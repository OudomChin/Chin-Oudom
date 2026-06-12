import React from 'react';

const Dropdown = ({ isOpen, children }) => {
    if (!isOpen) return null;

    return (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="py-2">{children}</div>
        </div>
    );
};

export default Dropdown;