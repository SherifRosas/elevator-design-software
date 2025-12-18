import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Rating,
  Typography,
  Box,
} from '@mui/material';

interface FeedbackFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: (feedback: { rating: number; comment: string }) => void;
}

function FeedbackForm({ open, onClose, onSubmit }: FeedbackFormProps) {
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (rating && onSubmit) {
      onSubmit({ rating, comment });
      setRating(null);
      setComment('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Feedback</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Typography component="legend" gutterBottom>
            How would you rate this feature?
          </Typography>
          <Rating
            value={rating}
            onChange={(_, newValue) => setRating(newValue)}
            size="large"
          />
        </Box>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Comments"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          sx={{ mt: 3 }}
          placeholder="Share your thoughts, suggestions, or report issues..."
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!rating}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default FeedbackForm;

