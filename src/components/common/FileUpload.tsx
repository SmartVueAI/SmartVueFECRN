import { Upload } from "lucide-react";
import React, {
	ChangeEvent,
	DragEvent,
	useCallback,
	useEffect,
	useReducer,
	useRef,
} from "react";
import { BASE_API } from "../../api/client";
import { useAppSelector } from "../../hooks/storeHook";

interface ExistingImage {
	url: string;
	name?: string;
	id?: string;
}

interface FileUploadProps {
	title?: string;
	subtitle?: string;
	label?: string;
	acceptedFileTypes?: string;
	multiple?: boolean;
	maxFileSize?: number; // in bytes
	onUploadComplete?: (data: {
		publicId: string;
		filePath: string;
		fileSize: number;
		fileFormat: string;
		productPublicId: string;
	}) => void;
	onUploadProgress?: (progress: number) => void;
	uploadUrl?: string;
	className?: string;
	error?: string;
	fullWidth?: boolean;
	additionalFormData?: Record<string, string>;
	formDataProps?: {
		productPublicId?: string;
		userId?: string;
	};
	onUploadStart?: () => void;
	onUploadEnd?: () => void;
	existingImages?: ExistingImage[];
	onExistingImageRemove?: (image: ExistingImage, index: number) => void;
}

interface UploadingFile {
	id: string;
	file: File;
	progress: number;
	uploadedFilePath?: string;
	error?: string;
	previewUrl?: string;
}

interface FileUploadState {
	isDragging: boolean;
	uploadingFiles: UploadingFile[];
	isUploading: boolean;
	uploadError: string | null;
	displayedExistingImages: ExistingImage[];
}

type FileUploadAction =
	| { type: "SET_DRAGGING"; payload: boolean }
	| { type: "SET_UPLOADING"; payload: boolean }
	| { type: "SET_UPLOAD_ERROR"; payload: string | null }
	| { type: "SET_EXISTING_IMAGES"; payload: ExistingImage[] }
	| { type: "ADD_UPLOADING_FILES"; payload: UploadingFile[] }
	| {
			type: "UPDATE_FILE_PROGRESS";
			payload: {
				id: string;
				progress: number;
				uploadedFilePath?: string;
				error?: string;
			};
	  }
	| { type: "REMOVE_UPLOADING_FILE"; payload: string }
	| { type: "REMOVE_EXISTING_IMAGE"; payload: number }
	| { type: "CLEAR_EXISTING_IMAGES" }
	| { type: "RESET_UPLOADING_FILES" };

const initialState: FileUploadState = {
	isDragging: false,
	uploadingFiles: [],
	isUploading: false,
	uploadError: null,
	displayedExistingImages: [],
};

function fileUploadReducer(
	state: FileUploadState,
	action: FileUploadAction
): FileUploadState {
	switch (action.type) {
		case "SET_DRAGGING":
			return { ...state, isDragging: action.payload };
		case "SET_UPLOADING":
			return { ...state, isUploading: action.payload };
		case "SET_UPLOAD_ERROR":
			return { ...state, uploadError: action.payload };
		case "SET_EXISTING_IMAGES":
			return { ...state, displayedExistingImages: action.payload };
		case "ADD_UPLOADING_FILES":
			return {
				...state,
				uploadingFiles: [...state.uploadingFiles, ...action.payload],
				uploadError: null, // Clear any previous errors
			};
		case "UPDATE_FILE_PROGRESS":
			return {
				...state,
				uploadingFiles: state.uploadingFiles.map((file) =>
					file.id === action.payload.id
						? {
								...file,
								progress: action.payload.progress,
								...(action.payload.uploadedFilePath && {
									uploadedFilePath: action.payload.uploadedFilePath,
								}),
								...(action.payload.error && { error: action.payload.error }),
						  }
						: file
				),
			};
		case "REMOVE_UPLOADING_FILE":
			return {
				...state,
				uploadingFiles: state.uploadingFiles.filter(
					(file) => file.id !== action.payload
				),
			};
		case "REMOVE_EXISTING_IMAGE":
			return {
				...state,
				displayedExistingImages: state.displayedExistingImages.filter(
					(_, index) => index !== action.payload
				),
			};
		case "CLEAR_EXISTING_IMAGES":
			return { ...state, displayedExistingImages: [] };
		case "RESET_UPLOADING_FILES":
			return { ...state, uploadingFiles: [] };
		default:
			return state;
	}
}

const FileUpload: React.FC<FileUploadProps> = ({
	label,
	title = "Upload an image",
	subtitle = "Drag and drop your file here or",
	acceptedFileTypes = "image/jpeg, image/png, image/svg+xml",
	multiple = false,
	maxFileSize = 5 * 1024 * 1024, // 5MB default
	onUploadComplete,
	onUploadProgress,
	uploadUrl = "/Upload/v1.0/CreateUpload",
	className = "",
	error,
	fullWidth = false,
	additionalFormData = {},
	formDataProps,
	onUploadEnd,
	onUploadStart,
	existingImages = [],
	onExistingImageRemove,
}) => {
	const fileInputRef = useRef<HTMLInputElement>(null);
	const abortControllersRef = useRef<Map<string, AbortController>>(new Map());
	const [state, dispatch] = useReducer(fileUploadReducer, initialState);
	const { user } = useAppSelector((state) => state.user);

	const widthClass = fullWidth ? "w-full" : "";

	// Initialize existing images when component mounts or existingImages prop changes
	useEffect(() => {
		dispatch({ type: "SET_EXISTING_IMAGES", payload: existingImages });
	}, [existingImages]);

	// Cleanup function to revoke object URLs and abort ongoing uploads
	useEffect(() => {
		return () => {
			// Cleanup object URLs
			state.uploadingFiles.forEach((file) => {
				if (file.previewUrl) {
					URL.revokeObjectURL(file.previewUrl);
				}
			});

			// Abort any ongoing uploads
			abortControllersRef.current.forEach((controller) => {
				controller.abort();
			});
			// eslint-disable-next-line react-hooks/exhaustive-deps
			abortControllersRef.current.clear();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// Validate individual file
	const validateFile = useCallback(
		(file: File): string | null => {
			const acceptedTypes = acceptedFileTypes
				.split(",")
				.map((type) => type.trim());

			if (!acceptedTypes.includes(file.type)) {
				return `File type "${
					file.type
				}" is not supported. Accepted types: ${getAcceptedFileTypesString()}`;
			}

			if (file.size > maxFileSize) {
				return `File size ${formatFileSize(
					file.size
				)} exceeds the maximum limit of ${formatFileSize(maxFileSize)}`;
			}

			if (file.size === 0) {
				return "File appears to be empty";
			}

			return null;
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[acceptedFileTypes, maxFileSize]
	);

	const handleFileChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
		const fileList = e.target.files;
		if (fileList) {
			processFiles(Array.from(fileList));
		}
		// Reset input value to allow selecting the same file again
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleDragOver = useCallback((e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		dispatch({ type: "SET_DRAGGING", payload: true });
	}, []);

	const handleDragLeave = useCallback((e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		// Only set dragging to false if we're leaving the drop zone entirely
		if (!e.currentTarget.contains(e.relatedTarget as Node)) {
			dispatch({ type: "SET_DRAGGING", payload: false });
		}
	}, []);

	const handleDrop = useCallback((e: DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.stopPropagation();
		dispatch({ type: "SET_DRAGGING", payload: false });

		const fileList = e.dataTransfer.files;
		if (fileList) {
			processFiles(Array.from(fileList));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const processFiles = useCallback(
		(files: File[]) => {
			if (files.length === 0) return;

			// Validate files and collect errors
			const validationResults = files.map((file) => ({
				file,
				error: validateFile(file),
			}));

			const validFiles = validationResults.filter((result) => !result.error);
			const invalidFiles = validationResults.filter((result) => result.error);

			// Show validation errors
			if (invalidFiles.length > 0) {
				const errorMessages = invalidFiles
					.map((result) => `${result.file.name}: ${result.error}`)
					.join("; ");
				dispatch({ type: "SET_UPLOAD_ERROR", payload: errorMessages });
			}

			if (validFiles.length === 0) {
				return;
			}

			// Clear existing images when new upload starts (optional behavior)
			if (!multiple && state.displayedExistingImages.length > 0) {
				dispatch({ type: "CLEAR_EXISTING_IMAGES" });
			}

			// Create new uploading files with unique IDs and preview URLs
			const newUploadingFiles: UploadingFile[] = validFiles.map(({ file }) => {
				const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
				const previewUrl = isImageFile(file)
					? URL.createObjectURL(file)
					: undefined;

				return {
					id,
					file,
					progress: 0,
					previewUrl,
				};
			});

			dispatch({ type: "ADD_UPLOADING_FILES", payload: newUploadingFiles });

			// Start upload process
			uploadFiles(newUploadingFiles);
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[validateFile, multiple, state.displayedExistingImages.length]
	);

	const uploadFiles = useCallback(
		async (filesToUpload: UploadingFile[]) => {
			dispatch({ type: "SET_UPLOADING", payload: true });
			if (onUploadStart) onUploadStart();

			try {
				// Upload files concurrently if multiple is true, otherwise sequentially
				if (multiple) {
					await Promise.allSettled(
						filesToUpload.map((fileData) => uploadSingleFile(fileData))
					);
				} else {
					for (const fileData of filesToUpload) {
						await uploadSingleFile(fileData);
					}
				}
			} finally {
				dispatch({ type: "SET_UPLOADING", payload: false });
				if (onUploadEnd) onUploadEnd();
			}
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[multiple, onUploadStart, onUploadEnd]
	);

	const uploadSingleFile = useCallback(
		async (fileData: UploadingFile) => {
			const abortController = new AbortController();
			abortControllersRef.current.set(fileData.id, abortController);

			try {
				const formData = new FormData();
				formData.append("uploadFile", fileData.file);
				formData.append(
					"productPublicId",
					formDataProps?.productPublicId || ""
				);
				formData.append("userId", formDataProps?.userId || "");

				// Add any additional form data
				Object.entries(additionalFormData).forEach(([key, value]) => {
					formData.append(key, value);
				});

				// Create XMLHttpRequest for better progress tracking
				const xhr = new XMLHttpRequest();

				// Set up progress tracking
				xhr.upload.onprogress = (event) => {
					if (event.lengthComputable) {
						const progress = Math.round((event.loaded / event.total) * 100);
						dispatch({
							type: "UPDATE_FILE_PROGRESS",
							payload: { id: fileData.id, progress },
						});

						if (onUploadProgress) {
							const overallProgress = calculateOverallProgress();
							onUploadProgress(overallProgress);
						}
					}
				};

				// Promise wrapper for XMLHttpRequest
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				const uploadPromise = new Promise<any>((resolve, reject) => {
					xhr.onload = () => {
						if (xhr.status >= 200 && xhr.status < 300) {
							try {
								const response = JSON.parse(xhr.responseText);
								resolve(response);
							} catch (e) {
								console.log(e);
								reject(new Error("Invalid response format"));
							}
						} else {
							try {
								const errorData = JSON.parse(xhr.responseText);
								reject(
									new Error(
										errorData.message || `HTTP ${xhr.status}: Upload failed`
									)
								);
							} catch (e) {
								console.log(e);
								reject(new Error(`HTTP ${xhr.status}: Upload failed`));
							}
						}
					};

					xhr.onerror = () => reject(new Error("Network error occurred"));
					xhr.ontimeout = () => reject(new Error("Upload timeout"));
					xhr.onabort = () => reject(new Error("Upload cancelled"));

					// Set timeout (30 seconds)
					xhr.timeout = 30000;

					xhr.open("POST", BASE_API + uploadUrl);
					xhr.send(formData);
				});

				// Handle abort signal
				abortController.signal.addEventListener("abort", () => {
					xhr.abort();
				});

				const responseData = await uploadPromise;

				if (responseData.isSuccessful) {
					const fileUrl = responseData.data;

					// Update file to 100% progress and store the file path
					dispatch({
						type: "UPDATE_FILE_PROGRESS",
						payload: {
							id: fileData.id,
							progress: 100,
							uploadedFilePath: fileUrl.filePath,
						},
					});

					// Call the completion callback
					if (onUploadComplete) {
						onUploadComplete(fileUrl);
					}
				} else {
					throw new Error(responseData.remark || "Upload failed");
				}
			} catch (error) {
				const errorMessage =
					error instanceof Error ? error.message : "Upload failed";
				dispatch({
					type: "UPDATE_FILE_PROGRESS",
					payload: {
						id: fileData.id,
						progress: -1,
						error: errorMessage,
					},
				});
				console.error("Error uploading file:", error);
			} finally {
				abortControllersRef.current.delete(fileData.id);
			}
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[
			formDataProps,
			user,
			additionalFormData,
			uploadUrl,
			onUploadComplete,
			onUploadProgress,
		]
	);

	const calculateOverallProgress = useCallback((): number => {
		if (state.uploadingFiles.length === 0) return 0;

		const totalProgress = state.uploadingFiles.reduce((sum, file) => {
			// Don't count error files (-1) in progress calculation
			return sum + (file.progress >= 0 ? file.progress : 0);
		}, 0);

		return totalProgress / state.uploadingFiles.length;
	}, [state.uploadingFiles]);

	const handleBrowseClick = useCallback(() => {
		if (fileInputRef.current) {
			fileInputRef.current.click();
		}
	}, []);

	const removeFile = useCallback(
		(id: string) => {
			const fileToRemove = state.uploadingFiles.find((f) => f.id === id);
			if (fileToRemove) {
				// Abort upload if in progress
				const abortController = abortControllersRef.current.get(id);
				if (abortController) {
					abortController.abort();
					abortControllersRef.current.delete(id);
				}

				// Revoke object URL to prevent memory leaks
				if (fileToRemove.previewUrl) {
					URL.revokeObjectURL(fileToRemove.previewUrl);
				}

				dispatch({ type: "REMOVE_UPLOADING_FILE", payload: id });
			}
		},
		[state.uploadingFiles]
	);

	const removeExistingImage = useCallback(
		(index: number) => {
			const imageToRemove = state.displayedExistingImages[index];
			dispatch({ type: "REMOVE_EXISTING_IMAGE", payload: index });

			// Call the callback to notify parent component
			if (onExistingImageRemove) {
				onExistingImageRemove(imageToRemove, index);
			}
		},
		[state.displayedExistingImages, onExistingImageRemove]
	);

	// Format file size
	const formatFileSize = useCallback((bytes: number): string => {
		if (bytes === 0) return "0 B";
		if (bytes < 1024) return bytes + " B";
		if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
		return (bytes / (1024 * 1024)).toFixed(1) + " MB";
	}, []);

	// Extract file extension from file name
	const getFileExtension = useCallback((filename: string): string => {
		return filename.split(".").pop()?.toUpperCase() || "";
	}, []);

	// Check if file is an image type
	const isImageFile = useCallback((file: File): boolean => {
		return file.type.startsWith("image/");
	}, []);

	// Helper to create a readable list of accepted file types
	const getAcceptedFileTypesString = useCallback((): string => {
		return acceptedFileTypes
			.split(",")
			.map((type) => type.trim().replace("image/", "").toUpperCase())
			.join(", ");
	}, [acceptedFileTypes]);

	// Get status icon/text based on progress
	const getUploadStatus = useCallback((progress: number, error?: string) => {
		if (error || progress < 0) return "🚫";
		if (progress === 100) return "✅";
		return null; // In progress
	}, []);

	// Render file preview for uploading files
	const renderFilePreview = useCallback(
		(fileData: UploadingFile) => {
			if (
				fileData.progress === 100 &&
				fileData.uploadedFilePath &&
				isImageFile(fileData.file)
			) {
				// Show the actual uploaded image if available and it's an image file
				return (
					<div className="flex-shrink-0 w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center overflow-hidden mr-3">
						<img
							src={fileData.uploadedFilePath}
							alt="Uploaded"
							className="w-full h-full object-cover"
							loading="lazy"
						/>
					</div>
				);
			} else if (fileData.previewUrl && isImageFile(fileData.file)) {
				// Show preview for image files
				return (
					<div className="flex-shrink-0 w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center overflow-hidden mr-3">
						<img
							src={fileData.previewUrl}
							alt="Preview"
							className="w-full h-full object-cover"
							loading="lazy"
						/>
					</div>
				);
			} else {
				// Show file extension for non-images
				return (
					<div className="flex-shrink-0 w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center mr-3">
						<span className="text-xs font-medium">
							{getFileExtension(fileData.file.name)}
						</span>
					</div>
				);
			}
		},
		[isImageFile, getFileExtension]
	);

	// Render existing image preview
	const renderExistingImagePreview = useCallback((image: ExistingImage) => {
		return (
			<div className="flex-shrink-0 w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center overflow-hidden mr-3">
				<img
					src={image.url}
					alt={image.name || "Existing image"}
					className="w-full h-full object-cover"
					loading="lazy"
				/>
			</div>
		);
	}, []);

	const hasAnyFiles =
		state.displayedExistingImages.length > 0 || state.uploadingFiles.length > 0;

	return (
		<div className={`${widthClass} ${className}`}>
			{label && (
				<label
					className="block text-sm font-medium text-black dark:text-white mb-1"
					htmlFor="file-upload"
				>
					{label}
				</label>
			)}

			<div
				className={`border-2 border-dashed rounded-md p-6 transition-colors text-center 
          ${
						state.isDragging
							? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
							: "border-black dark:border-white"
					} 
          ${error || state.uploadError ? "border-red-500" : ""}`}
				onDragOver={handleDragOver}
				onDragLeave={handleDragLeave}
				onDrop={handleDrop}
			>
				<input
					title="File Upload"
					id="file-upload"
					type="file"
					ref={fileInputRef}
					onChange={handleFileChange}
					accept={acceptedFileTypes}
					multiple={multiple}
					className="hidden"
					disabled={state.isUploading}
				/>

				{!hasAnyFiles ? (
					<>
						<div className="flex justify-center mb-4">
							<div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full">
								<Upload className="h-8 w-8 text-gray-500 dark:text-gray-300" />
							</div>
						</div>
						<h3 className="text-lg font-medium mb-2">{title}</h3>
						<p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
							{subtitle}{" "}
							<button
								type="button"
								className="text-blue-500 hover:text-blue-700 font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
								onClick={handleBrowseClick}
								disabled={state.isUploading}
							>
								upload from your computer
							</button>
						</p>
						<p className="text-xs text-gray-500 dark:text-gray-400">
							Accepted formats: {getAcceptedFileTypesString()} • Max size:{" "}
							{formatFileSize(maxFileSize)}
						</p>
					</>
				) : (
					<div className="space-y-4">
						{/* Render existing images */}
						{state.uploadingFiles.length === 0 &&
							state.displayedExistingImages.map((image, index) => (
								<div
									key={`existing-${index}`}
									className="flex items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-md border border-green-200 dark:border-green-700"
								>
									{renderExistingImagePreview(image)}
									<div className="flex-grow min-w-0">
										<p className="text-sm font-medium truncate">
											{image.name || `Existing image ${index + 1}`}
										</p>
										<p className="text-xs text-green-600 dark:text-green-400">
											Previously uploaded
										</p>
									</div>
									<div className="ml-2 flex items-center">
										<span className="mr-2 text-green-500">✅</span>
										<button
											type="button"
											onClick={() => removeExistingImage(index)}
											className="text-gray-500 hover:text-red-500 cursor-pointer p-1"
											title="Remove existing image"
											disabled={state.isUploading}
										>
											✕
										</button>
									</div>
								</div>
							))}

						{/* Render uploading files */}
						{state.uploadingFiles.map((fileData) => (
							<div
								key={fileData.id}
								className="flex items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-md"
							>
								{renderFilePreview(fileData)}
								<div className="flex-grow min-w-0">
									<p
										className="text-sm font-medium truncate"
										title={fileData.file.name}
									>
										{fileData.file.name}
									</p>
									<p className="text-xs text-gray-500 dark:text-gray-400">
										{formatFileSize(fileData.file.size)}
									</p>
									{fileData.error && (
										<p
											className="text-xs text-red-500 mt-1"
											title={fileData.error}
										>
											{fileData.error}
										</p>
									)}
									{!fileData.error && (
										<div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full mt-1">
											<div
												className={`h-1 rounded-full transition-all duration-300 ${
													fileData.progress < 0
														? "bg-red-500"
														: fileData.progress === 100
														? "bg-green-500"
														: "bg-blue-500"
												}`}
												style={{
													width: `${
														fileData.progress < 0 ? 100 : fileData.progress
													}%`,
												}}
											></div>
										</div>
									)}
								</div>
								<div className="ml-2 flex items-center">
									{getUploadStatus(fileData.progress, fileData.error) && (
										<span
											className={`mr-2 ${
												fileData.progress === 100
													? "text-green-500"
													: "text-red-500"
											}`}
										>
											{getUploadStatus(fileData.progress, fileData.error)}
										</span>
									)}
									<button
										type="button"
										onClick={() => removeFile(fileData.id)}
										className="text-gray-500 hover:text-red-500 cursor-pointer p-1 disabled:opacity-50 disabled:cursor-not-allowed"
										disabled={
											state.isUploading &&
											fileData.progress > 0 &&
											fileData.progress < 100
										}
										title="Remove file"
									>
										✕
									</button>
								</div>
							</div>
						))}

						{/* Add more files button */}
						{multiple && (
							<button
								type="button"
								className="text-blue-500 hover:text-blue-700 text-sm font-medium cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
								onClick={handleBrowseClick}
								disabled={state.isUploading}
							>
								{state.uploadingFiles.length > 0 ||
								state.displayedExistingImages.length > 0
									? "Add more files"
									: "Upload files"}
							</button>
						)}
					</div>
				)}
			</div>

			{(error || state.uploadError) && (
				<div className="mt-2 p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-md">
					<p className="text-sm text-red-600 dark:text-red-400">
						{error || state.uploadError}
					</p>
				</div>
			)}
		</div>
	);
};

export default FileUpload;
