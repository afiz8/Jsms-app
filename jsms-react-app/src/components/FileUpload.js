import React, { useState } from 'react';

const FileUpload = ({ onFilesChange, maxFiles = 5, acceptedTypes = '*/*', label = 'Upload Files (Photos/Documents)' }) => {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).slice(0, maxFiles - files.length);
    const newFiles = [...files, ...droppedFiles];
    setFiles(newFiles);
    onFilesChange(newFiles);
  };

  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files).slice(0, maxFiles - files.length);
    const newFiles = [...files, ...selectedFiles];
    setFiles(newFiles);
    onFilesChange(newFiles);
  };

  const removeFile = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    onFilesChange(newFiles);
  };

  const getFilePreview = (file) => {
    if (file.type.startsWith('image/')) {
      return URL.createObjectURL(file);
    }
    return null;
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        {label} - Max {maxFiles} files
      </label>
      <div
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
          dragging
            ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/30'
            : 'border-gray-300 hover:border-blue-400 dark:border-gray-600 dark:hover:border-blue-500'
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className="text-4xl mb-4">📎</div>
        <p className="text-lg font-semibold mb-2">Drop files here or click to browse</p>
        <p className="text-sm text-gray-500 mb-4">Supports images, PDFs, docs (up to 10MB each)</p>
        <input
          type="file"
          multiple
          accept={acceptedTypes}
          onChange={handleChange}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-bold cursor-pointer transition-colors shadow-lg hover:shadow-xl"
        >
          Choose Files
        </label>
      </div>

      {files.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-4 border-t">
          {files.map((file, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-4 rounded-xl shadow-md relative group">
              {getFilePreview(file) ? (
                <img
                  src={getFilePreview(file)}
                  alt={file.name}
                  className="w-full h-24 object-cover rounded-lg mb-2"
                />
              ) : (
                <div className="w-full h-24 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {file.name.split('.').pop().toUpperCase()}
                  </span>
                </div>
              )}
              <p className="text-xs text-gray-600 dark:text-gray-400 truncate mb-2 line-clamp-1">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
              <button
                onClick={() => removeFile(index)}
                className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow-lg hover:bg-red-600 transition-all group-hover:scale-110"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      
      <p className={`text-xs ${files.length >= maxFiles ? 'text-red-500 font-semibold' : 'text-gray-500'}`}>
        {files.length}/{maxFiles} files selected
      </p>
    </div>
  );
};

export default FileUpload;

