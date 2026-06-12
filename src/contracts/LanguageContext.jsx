import React, {
    createContext,
    useState,
    useContext,
    useEffect,
} from 'react';

import translations from '../data/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(() => {
        return localStorage.getItem('language') || 'en';
    });

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    const t = (key) => {
        return (
            translations[language]?.[key] ||
            translations.en[key] ||
            key
        );
    };

    const changeLanguage = (lang) => {
        if (['en', 'kh'].includes(lang)) {
            setLanguage(lang);
        }
    };

    return (
        <LanguageContext.Provider
            value={{ language, changeLanguage, t }}
        >
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error(
            'useLanguage must be used within LanguageProvider'
        );
    }

    return context;
};

export default LanguageContext;