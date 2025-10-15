import { useEffect, useState } from 'react';
import { getFirestore, collection, query, where, getDocs } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDc0xKCsFod-w8OdhIP5acm4QMfUAfYRlQ",
    authDomain: "drink-b4747.firebaseapp.com",
    databaseURL: "https://drink-b4747-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "drink-b4747",
    storageBucket: "drink-b4747.appspot.com",
    messagingSenderId: "362575237237",
    appId: "1:362575237237:web:b32de6300afc4c82f6683c",
    measurementId: "G-4RF2BW1DKD"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const MainScreen = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Function to filter events by timestamp
    const fetchEvents = async () => {
      try {
        const startTimestamp = new Date('2025-01-01T00:00:00Z');
        const endTimestamp = new Date('2025-01-31T23:59:59Z');

        // Query to filter events by timestamp range
        const eventsQuery = query(
          collection(db, 'UDLUzchfSsVAAcl5ERXeaSmDy2o11', 'sales'),
          where('timestamp', '>=', startTimestamp),
          where('timestamp', '<=', endTimestamp)
        );

        const querySnapshot = await getDocs(eventsQuery);
        const eventsData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        setEvents(eventsData);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError('Error fetching events.');
        setLoading(false);
      }
    };

    fetchEvents();
  }, []); // Empty dependency array ensures this runs once on component mount

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Filtered Events</h1>
      {events.length === 0 ? (
        <p>No events found in this date range.</p>
      ) : (
        events.map(event => (
          <div key={event.id}>
            <h3>{event.title}</h3>
            <p>Date: {new Date(event.timestamp.seconds * 1000).toLocaleString()}</p>
            <p>{event.description}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default MainScreen;
