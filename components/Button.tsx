interface ButtonProps{
    onClick: () => void;
    children: React.ReactNode;
}

export default function Button({onClick, children}: ButtonProps){
    return(
        <button onClick={onClick}
        className="px-3 py-6 rounded-xl bg-green-500 text-white font-semibold shadow-md hover:bg-green-800 hover:shadow-xl ease-in-out">
            {children}

        </button>

    );
}