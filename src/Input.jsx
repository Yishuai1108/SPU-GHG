import React, { useState } from 'react';

// Icon Components
function FolderIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 7V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V9C21 7.89543 20.1046 7 19 7H12L10 5H5C3.89543 5 3 5.89543 3 7Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function DataTableIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="1.5"/>
      <line x1="3" y1="9" x2="21" y2="9" strokeWidth="1.5"/>
      <line x1="3" y1="15" x2="21" y2="15" strokeWidth="1.5"/>
      <line x1="9" y1="9" x2="9" y2="21" strokeWidth="1.5"/>
    </svg>
  );
}

function MonitorUploadIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor">
      <rect x="6" y="8" width="36" height="24" rx="2" strokeWidth="2"/>
      <line x1="24" y1="32" x2="24" y2="40" strokeWidth="2"/>
      <line x1="16" y1="40" x2="32" y2="40" strokeWidth="2"/>
      <path d="M24 16V24M24 16L20 20M24 16L28 20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function SharePointIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="currentColor">
      <path d="M32,1A31,31,0,1,0,63,32,31.035,31.035,0,0,0,32,1Zm0,60c-5.008,0-9.7-5.054-12.468-13H44.468C41.705,55.946,37.008,61,32,61ZM23,46H18.9q-.282-.977-.527-2H45.63q-.245,1.023-.527,2ZM3.025,33h10.7A5.93,5.93,0,0,0,11,38a6.006,6.006,0,0,0,5.307,5.957Q16.544,45,16.817,46H6.614A28.8,28.8,0,0,1,3.025,33ZM32,3c4.23,0,8.078,3.466,10.819,9H21.191C23.977,6.393,27.861,3,32,3ZM43.723,14a44.52,44.52,0,0,1,2.945,11.977A8.968,8.968,0,0,0,40,23a8.874,8.874,0,0,0-2.883.479,11.972,11.972,0,0,0-18.35-5.032A38.594,38.594,0,0,1,20.278,14ZM47,42H36V36h2a1,1,0,0,0,.759-1.65l-6-7a1.031,1.031,0,0,0-1.518,0l-6,7A1,1,0,0,0,26,36h2v6H17a3.99,3.99,0,0,1-.6-7.936,1,1,0,0,0,.737-1.451A9.87,9.87,0,0,1,16,28a10,10,0,0,1,19.567-2.907,1,1,0,0,0,1.393.61A6.92,6.92,0,0,1,40,25a6.946,6.946,0,0,1,6.926,7.958,1,1,0,0,0,.808,1.118A4,4,0,0,1,47,42ZM29,34h-.826L32,29.536,35.826,34H35a1,1,0,0,0-1,1v7H30V35A1,1,0,0,0,29,34ZM16.023,21.343A11.878,11.878,0,0,0,14.392,31H3.025A28.847,28.847,0,0,1,9.288,14h8.833A44.651,44.651,0,0,0,16.023,21.343Zm31.67,22.614A5.979,5.979,0,0,0,50.276,33h10.7a28.8,28.8,0,0,1-3.589,13h-10.2Q47.457,45,47.693,43.957ZM48.987,31A49.954,49.954,0,0,0,45.9,14h8.815a28.847,28.847,0,0,1,6.263,17ZM52.97,12H45.057a23.328,23.328,0,0,0-5.752-8.067A29.019,29.019,0,0,1,52.97,12ZM24.7,3.932A23.094,23.094,0,0,0,18.959,12H11.03A29.013,29.013,0,0,1,24.7,3.932ZM7.829,48h9.586c1.742,5.338,4.294,9.506,7.319,12.078A29.1,29.1,0,0,1,7.829,48ZM39.266,60.078c3.025-2.572,5.577-6.74,7.319-12.078h9.586A29.1,29.1,0,0,1,39.266,60.078Z"/>
    </svg>
  );
}

function SearchIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="11" cy="11" r="8" strokeWidth="2"/>
      <path d="m21 21-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function CloseIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" strokeLinecap="round"/>
      <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export default function Input({ onNext }) {
  const [folders, setFolders] = useState([
    { id: 1, name: 'Department Consumption Data', tag: '#Consumption', files: [] },
    { id: 2, name: 'GWP Factor Data', tag: '#GWP', files: [] },
    { id: 3, name: 'EFID Factor Data', tag: '#EFID', files: [] },
  ]);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileTag, setFileTag] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setFileName(file.name.replace(/\.[^/.]+$/, ''));
      setShowUploadModal(true);
    }
    e.target.value = '';
  };

  const handleUploadConfirm = () => {
    if (!fileTag || !fileName) {
      alert('Please select a tag and provide a file name');
      return;
    }

    const newFile = {
      id: Date.now(),
      name: fileName,
      originalName: selectedFile.name,
    };

    setFolders(prev => prev.map(folder => {
      if (folder.tag === fileTag) {
        return {
          ...folder,
          files: [...folder.files, newFile]
        };
      }
      return folder;
    }));

    setShowUploadModal(false);
    setSelectedFile(null);
    setFileTag('');
    setFileName('');
  };

  const handleUploadCancel = () => {
    setShowUploadModal(false);
    setSelectedFile(null);
    setFileTag('');
    setFileName('');
  };

  return (
    <div className="bg-white relative w-full min-h-screen overflow-auto" data-name="INPUT">
      <div className="sticky top-0 left-0 w-full h-[62px] bg-[#365D60] flex items-center justify-between px-[64px] z-20">
        <div className="flex items-center gap-[12px]">
          <img src="/logo.png" alt="Logo" className="h-[40px] w-auto" />
          <p className="font-['Noto_Sans',sans-serif] font-bold text-[24px] text-white">EcoMetrics</p>
        </div>
        <div className="bg-white rounded-[10px] w-[331px] h-[40px] flex items-center px-[12px]">
          <SearchIcon className="w-[20px] h-[20px] text-[#7E7E7E]" />
        </div>
      </div>

      <div className="sticky top-[62px] bg-white left-[64px] right-[64px] py-[19px] px-[64px] flex items-center z-10 border-b border-[#EEEEEE]">
        <div className="flex items-center gap-[12px]">
          <div className="w-[32px] h-[32px] rounded-full bg-[#29ABB5] flex items-center justify-center flex-shrink-0">
            <p className="font-['Noto_Sans',sans-serif] font-bold text-[14px] text-white">1</p>
          </div>
          <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#13383B] whitespace-nowrap">Upload Your Data</p>
        </div>
        <div className="flex-1 h-[2px] bg-[#ACC2C5] mx-[16px]"></div>
        <div className="flex items-center gap-[12px]">
          <div className="w-[32px] h-[32px] rounded-full bg-white border-2 border-[#ACC2C5] flex items-center justify-center flex-shrink-0">
            <p className="font-['Noto_Sans',sans-serif] font-bold text-[14px] text-[#7E7E7E]">2</p>
          </div>
          <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#7E7E7E] whitespace-nowrap">Data Cleaning</p>
        </div>
        <div className="flex-1 h-[2px] bg-[#ACC2C5] mx-[16px]"></div>
        <div className="flex items-center gap-[12px]">
          <div className="w-[32px] h-[32px] rounded-full bg-white border-2 border-[#ACC2C5] flex items-center justify-center flex-shrink-0">
            <p className="font-['Noto_Sans',sans-serif] font-bold text-[14px] text-[#7E7E7E]">3</p>
          </div>
          <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#7E7E7E] whitespace-nowrap">Data Processing</p>
        </div>
        <div className="flex-1 h-[2px] bg-[#ACC2C5] mx-[16px]"></div>
        <div className="flex items-center gap-[12px]">
          <div className="w-[32px] h-[32px] rounded-full bg-white border-2 border-[#ACC2C5] flex items-center justify-center flex-shrink-0">
            <p className="font-['Noto_Sans',sans-serif] font-bold text-[14px] text-[#7E7E7E]">4</p>
          </div>
          <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#7E7E7E] whitespace-nowrap">Data Visualization</p>
        </div>
      </div>

      <div className="px-[64px] py-[32px] flex gap-[24px]">
        <div className="w-[58%] h-[786px] bg-[#F5F5F5] rounded-[10px] p-[24px] relative overflow-hidden">
          <p className="font-['Noto_Sans',sans-serif] font-bold text-[26px] text-[#13383B] mb-[24px]">Raw Data staging area</p>
          <div className="overflow-y-auto pr-[8px]" style={{ height: 'calc(100% - 80px)' }}>
            {folders.map((folder) => (
              <div key={folder.id} className="mb-[24px]">
                <div className="bg-white h-[49px] flex items-center px-[17px] justify-between border-l-4 border-[#29ABB5]">
                  <div className="flex items-center gap-[12px]">
                    <FolderIcon className="w-[24px] h-[24px] text-[#365D60]" />
                    <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#13383B]">{folder.name}</p>
                  </div>
                  <div className="bg-[#29ABB5]/10 px-[5px] py-0 rounded-[4px]">
                    <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#365D60]">{folder.tag}</p>
                  </div>
                </div>
                {folder.files.map((file) => (
                  <div key={file.id} className="bg-white h-[49px] flex items-center px-[17px] border-t border-[#EEEEEE] hover:bg-[#29ABB5]/10 transition">
                    <div className="flex items-center gap-[12px] pl-[36px]">
                      <DataTableIcon className="w-[24px] h-[24px] text-[#7E7E7E]" />
                      <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#13383B]">{file.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 h-[786px] pt-[24px] pb-[24px] pl-[24px] relative">
          <p className="font-['Noto_Sans',sans-serif] font-bold text-[26px] text-[#13383B] mb-[16px]">Upload Your Data</p>
          <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#7E7E7E] mb-[36px]">Once uploaded, the data file will appear in the Raw Data staging area on the left where you can edit it</p>
          <div className="grid grid-cols-2 gap-[12px] mb-[24px]">
            <label className="h-[213px] bg-white border-2 border-[#29ABB5] rounded-[10px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.1)] cursor-pointer hover:bg-[#f0f9fa] transition">
              <input type="file" className="hidden" onChange={handleFileSelect} accept=".csv,.xlsx,.xls" />
              <div className="h-[176px] flex items-center justify-center">
                <MonitorUploadIcon className="w-[48px] h-[48px] text-[#29ABB5]" />
              </div>
              <div className="bg-[#29ABB5] h-[37px] rounded-bl-[10px] rounded-br-[10px] flex items-center justify-center">
                <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-white">Upload from Local</p>
              </div>
            </label>
            <div className="h-[213px] bg-[#EEEEEE] rounded-[10px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.15)] opacity-50 cursor-not-allowed">
              <div className="h-[176px] flex items-center justify-center">
                <SharePointIcon className="w-[44px] h-[44px] text-[#7E7E7E]" />
              </div>
              <div className="bg-white h-[37px] rounded-bl-[10px] rounded-br-[10px] flex items-center justify-center">
                <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-[#7E7E7E]">Upload SharePoint Folder</p>
              </div>
            </div>
          </div>
          <div className="mt-[24px]">
            <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-black mb-[8px]">Note:</p>
            <p className="font-['Noto_Sans',sans-serif] font-normal text-[14px] text-black">You may upload folders (e.g., separating consumption data, GWP, and EFID) to help the system classify different data types. <span className="italic underline">However, the files inside each folder must be in CSV or Excel format.</span></p>
          </div>
          <div className="absolute bottom-0 left-0 right-0">
            <div onClick={onNext} className="bg-[#29ABB5] rounded-[24.5px] h-[49px] w-full flex items-center justify-center cursor-pointer hover:bg-[#50B461] transition">
              <p className="font-['Noto_Sans',sans-serif] font-bold text-[18px] text-white">Upload Completed</p>
            </div>
          </div>
        </div>
      </div>

      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={handleUploadCancel}>
          <div className="bg-white rounded-[10px] p-[32px] w-[500px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.25)]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-[24px]">
              <p className="font-['Noto_Sans',sans-serif] font-bold text-[20px] text-[#575757]">Upload File</p>
              <CloseIcon className="w-[24px] h-[24px] text-[#575757] cursor-pointer" onClick={handleUploadCancel} />
            </div>
            <div className="mb-[24px]">
              <label className="font-['Noto_Sans',sans-serif] font-medium text-[14px] text-[#575757] block mb-[8px]">File Name <span className="text-red-500">*</span></label>
              <input type="text" value={fileName} onChange={(e) => setFileName(e.target.value)} className="w-full border border-[#d9d9d9] rounded-[8px] px-[12px] py-[8px] font-['Noto_Sans',sans-serif] text-[14px] focus:outline-none focus:border-[#b0b0b0]" placeholder="Enter file name" />
            </div>
            <div className="mb-[32px]">
              <label className="font-['Noto_Sans',sans-serif] font-medium text-[14px] text-[#575757] block mb-[8px]">Select Tag <span className="text-red-500">*</span></label>
              <div className="flex gap-[12px]">
                {['#Consumption', '#GWP', '#EFID'].map((tag) => (
                  <button key={tag} onClick={() => setFileTag(tag)} className={`flex-1 h-[40px] rounded-[8px] font-['Noto_Sans',sans-serif] text-[14px] transition ${fileTag === tag ? 'bg-[#29ABB5]/10 text-[#365D60] border-2 border-[#29ABB5]' : 'bg-[#e3e3e3] text-[#575757] hover:bg-[#d8d8d8] border-2 border-transparent'}`}>{tag}</button>
                ))}
              </div>
            </div>
            <div className="flex gap-[12px]">
              <button onClick={handleUploadCancel} className="flex-1 h-[40px] bg-[#e3e3e3] rounded-[8px] font-['Noto_Sans',sans-serif] text-[14px] text-[#575757] hover:bg-[#d8d8d8] transition">Cancel</button>
              <button onClick={handleUploadConfirm} disabled={!fileTag} className={`flex-1 h-[40px] rounded-[8px] font-['Noto_Sans',sans-serif] text-[14px] transition ${fileTag ? 'bg-[#29ABB5] text-white hover:bg-[#238d96] cursor-pointer' : 'bg-[#e3e3e3] text-[#7E7E7E] cursor-not-allowed'}`}>Confirm Upload</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}