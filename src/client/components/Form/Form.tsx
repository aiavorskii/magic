import React from "react";

type FormProps = {
    action?: string;
    method?: "GET" | "POST";
    children: React.ReactNode;
    submitCallback?: (e: React.FormEvent<HTMLFormElement>) => void;
};

const Form: React.FC<FormProps> = ({action, method, children, submitCallback}) => {
    return (
        <form method={method} action={action} className="w-full max-w-sm" onSubmit={submitCallback}>
            { children }
        </form>
    );
};

export default Form;