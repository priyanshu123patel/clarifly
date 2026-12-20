import { useState } from "react";

export function useToast() {

    const [show, setShow] = useState(false);

    const [message, setMessage] = useState("");

    function triggerToast(msg: string) {

        setMessage(msg);

        setShow(true);

        setTimeout(() => {
            setShow(false);
        }, 2000);
    }

    return {
        show,
        message,
        triggerToast,
    };
}