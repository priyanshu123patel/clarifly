
import { APP } from "../../constants/app";

export default function Header() {
    return (
        <header>
                <h1 className="text-2xl font-bold">
                    {APP.NAME}
                </h1>
            
            <p className="text-sm text-gray-500">
                {APP.TAGLINE}
            </p>
        </header>
    );
}