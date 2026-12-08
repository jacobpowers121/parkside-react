import { useState } from 'react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TestButton, { ButtonColor, type ButtonProps } from '../components/TestButton.tsx';

const colors = Object.values(ButtonColor);

// Route: "/playground". The button from our first lessons: props, state and events.
function PlaygroundPage() {
    const [color, setColor] = useState<ButtonColor>(ButtonColor.BLUE);

    const handleClick = () => {
        setColor((current) => {
            const nextIndex = (colors.indexOf(current) + 1) % colors.length;
            return colors[nextIndex];
        });
    };

    const buttonProps: ButtonProps = {
        buttonText: 'Click Me!',
        buttonColor: color,
        onClick: handleClick,
    };

    return (
        <Stack spacing={3}>
            <div>
                <Typography variant="h4" component="h1">
                    Playground
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    The TestButton from our first lessons. Each click moves to the next color.
                </Typography>
            </div>
            <Paper variant="outlined" sx={{ p: 4 }}>
                <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
                    <TestButton {...buttonProps} />
                    <Typography color="text.secondary">
                        Current color: <strong>{color}</strong>
                    </Typography>
                </Stack>
            </Paper>
        </Stack>
    );
}

export default PlaygroundPage;
