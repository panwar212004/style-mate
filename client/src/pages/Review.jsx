import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Review() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => navigate('/home'), 2000);
  };

  if (submitted) {
    return (
      <div className="confirm-page fade-in">
        <div className="confirm-icon">⭐</div>
        <h2>Thank You!</h2>
        <p>Your review has been submitted successfully</p>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)}>←</button>
        <h2>Leave a Review</h2>
      </div>

      <div style={{ textAlign: 'center', padding: '20px 20px 0' }}>
        <div style={{
          width: 70, height: 70, borderRadius: '50%',
          background: 'linear-gradient(135deg, #C59D5F, #A8834A)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 32, margin: '0 auto 12px', color: 'white'
        }}>
          💈
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 700 }}>Rahul Sharma</h3>
        <p style={{ fontSize: 13, color: '#888' }}>How was your experience?</p>
      </div>

      <div className="stars-container">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            className={`star-btn ${star <= rating ? 'active' : ''}`}
            onClick={() => setRating(star)}
          >
            ★
          </button>
        ))}
      </div>

      <div style={{ padding: '0 20px' }}>
        <textarea
          className="review-textarea"
          placeholder="Write your review here..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button
          className="btn btn-primary btn-block"
          style={{ marginTop: 24, opacity: rating === 0 ? 0.5 : 1 }}
          disabled={rating === 0}
          onClick={handleSubmit}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}
