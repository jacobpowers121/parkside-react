import { Link } from 'react-router';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';

type NotFoundPageProps = {
    message?: string;
};

// Route: "*" (any URL that no other route matches). CityPage also reuses it for unknown cities.
function NotFoundPage({ message = "We couldn't find that page." }: NotFoundPageProps) {
    return (
        <Paper variant="outlined" sx={{ p: 6, textAlign: 'center' }}>
            <CloudQueueIcon sx={{ fontSize: 56, color: 'text.secondary' }} />
            <Typography variant="h4" component="h1" sx={{ mt: 1 }}>
                Not found
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
                {message}
            </Typography>
            <Button component={Link} to="/" variant="contained" disableElevation>
                Back to the dashboard
            </Button>
        </Paper>
    );
}

export default NotFoundPage;
