export const ButtonColor = {
    BLUE: 'blue',
    GREEN: 'green',
    RED: 'red',
    BLACK: 'black',
} as const;

export type ButtonColor = typeof ButtonColor[keyof typeof ButtonColor];

export interface ButtonProps {
    buttonText: string;
    buttonColor?: ButtonColor;
    onClick?: () => void;
}

function TestButton(buttonProps: ButtonProps) {
    return (
        <button
            type="button"
            onClick={buttonProps.onClick}
            style={{
                borderRadius: '25px',
                border: '1px solid black',
                maxWidth: '100px',
                height: '50px',
                fontSize: '16px',
                backgroundColor: buttonProps.buttonColor || 'black',
                color: 'white'
            }}
        >
            {buttonProps.buttonText}
        </button>
    );
}

export default TestButton;
