import Button from '@mui/material/Button';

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
    const backgroundColor = buttonProps.buttonColor || 'black';

    return (
        <Button
            variant="contained"
            onClick={buttonProps.onClick}
            // sx is MUI's styling prop: like `style`, but it can use the theme and handle states like :hover
            sx={{
                borderRadius: '25px',
                border: '1px solid black',
                maxWidth: '100px',
                height: '50px',
                fontSize: '16px',
                px: 1.5, // theme spacing: 1.5 × 8px = 12px left/right
                whiteSpace: 'nowrap',
                letterSpacing: 'normal',
                textTransform: 'none', // MUI buttons are UPPERCASE by default
                bgcolor: backgroundColor,
                color: 'white',
                '&:hover': {
                    bgcolor: backgroundColor,
                    filter: 'brightness(0.85)',
                },
            }}
        >
            {buttonProps.buttonText}
        </Button>
    );
}

export default TestButton;
