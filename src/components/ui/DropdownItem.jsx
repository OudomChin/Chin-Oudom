import React from 'react';

const DropdownItem = ({ onClick, children, active }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full px-4 py-3 flex items-center gap-3 transition ${
                active
                    ? 'bg-blue-50 text-blue-600'
                    : 'hover:bg-gray-50 text-gray-700'
            }`}
        >
            {children}
        </button>
    );
};

export default DropdownItem;