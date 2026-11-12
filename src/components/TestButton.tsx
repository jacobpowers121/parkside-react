type TestButtonProps = {
    buttonText: string;
    buttonColor?: string;
};

function TestButton({ buttonText, buttonColor }: TestButtonProps) {
    return (
        <>
            <button
                type="button"
                style={{
                    borderRadius: '25px',
                    border: '1px solid black',
                    maxWidth: '100px',
                    height: '50px',
                    fontSize: '16px',
                    backgroundColor: buttonColor || 'black',
                    color: 'white'
                }}
            >
                {buttonText}
            </button>
        </>
    );
}

export default TestButton;
