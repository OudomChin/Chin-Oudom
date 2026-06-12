import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import NavLink from "../data/NavLink";
import { useLanguage } from "../contracts/LanguageContext";

const MobileMenu = ({ isOpen, setIsOpen }) => {
    const { t } = useLanguage();

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ duration: 0.3 }}
                    className="fixed top-0 right-0 w-64 h-full bg-white shadow-xl z-50"
                >
                    <ul className="flex flex-col gap-6 p-6">
                        {NavLink.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.href}`}
                                    onClick={() => setIsOpen(false)}
                                    className="text-gray-700 hover:text-blue-600 text-lg"
                                >
                                    {t(item.key)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MobileMenu;