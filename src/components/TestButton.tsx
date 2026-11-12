type ButtonColor = 'blue' | 'green' | 'red' | 'black';

type TestButtonProps = {
    buttonText: string;
    buttonColor?: ButtonColor;
    onClick?: () => void;
};

function TestButton({ buttonText, buttonColor, onClick }: TestButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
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
    );
}

export default TestButton;
