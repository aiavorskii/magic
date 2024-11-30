import React from 'react';

type centerBoxProps = {
    title: string;
    children: React.ReactNode;
};

const CenteredBox: React.FC<centerBoxProps> = ({ children, title }) => {
    return (
        <div className="flex justify-center items-center h-screen bg-gray-200">
            <div className="bg-white p-16 rounded-lg shadow-lg">
                <h1 className="text-3xl font-bold mb-8 text-center">{ title }</h1>
                { children }
            </div>
        </div>
    );
}

export default CenteredBox;