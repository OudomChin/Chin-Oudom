import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../contracts/LanguageContext';
import languages from '../../data/languages';
import Dropdown from '../ui/Dropdown';
import DropdownItem from '../ui/DropdownItem';

const LanguageSwitcher = () => {
    const { language, changeLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    const current =
        languages.find((l) => l.code === language) ||
        languages[0];

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () =>
            document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (code) => {
        changeLanguage(code);
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={ref}>
            {/* Button */}
            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 transition-all duration-300 shadow-md hover:shadow-lg border border-blue-200"
            >
                <img
                    src={current.flag}
                    className="w-5 h-5"
                    alt={current.name}
                />
                <span className="font-medium text-sm">
                    {current.label}
                </span>
                <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-600 text-xs"
                >
                    ▼
                </motion.span>
            </motion.button>

            {/* Dropdown */}
            <Dropdown isOpen={isOpen}>
                {languages.map((lang) => (
                    <DropdownItem
                        key={lang.code}
                        active={language === lang.code}
                        onClick={() => handleSelect(lang.code)}
                    >
                        <img
                            src={lang.flag}
                            className="w-6 h-6"
                            alt={lang.name}
                        />
                        <div className="text-left">
                            <p className="text-sm font-medium">
                                {lang.name}
                            </p>
                            <p className="text-xs text-gray-500">
                                {lang.label}
                            </p>
                        </div>
                    </DropdownItem>
                ))}
            </Dropdown>
        </div>
    );
};

export default LanguageSwitcher;