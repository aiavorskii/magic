import React from "react";

const Loader: React.FC = () => {
    return (
        // webp file
        <div className="flex items-center justify-center h-screen">
            <img src="../assets/giphy.webp" alt="Loading..." className="w-16 h-16 animate-spin"/>
        </div>
    );
};

export default Loader;