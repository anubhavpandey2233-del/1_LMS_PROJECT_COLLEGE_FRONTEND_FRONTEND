
import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  CircularProgress,
  Alert,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Divider
} from '@mui/material';
import {
  FaEnvelope,
  FaCheckCircle,
  FaClock,
  FaSync,
  FaReply
} from 'react-icons/fa';

const API_URL = 'http://localhost:5000/api/v2/contact';

const ContactQueries = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [selectedContact, setSelectedContact] = useState(null);
  const [replyMessage, setReplyMessage] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${API_URL}/all`, {
        method: 'GET',
        credentials: 'include',
        headers: {
          Accept: 'application/json'
        }
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to fetch contact queries');
      }

      setContacts(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);
      setError('');
      setSuccess('');

      const response = await fetch(`${API_URL}/${id}/status`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({ status })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to update status');
      }

      setContacts(previous =>
        previous.map(contact =>
          contact._id === id
            ? { ...contact, ...result.data }
            : contact
        )
      );

      if (selectedContact?._id === id) {
        setSelectedContact(previous => ({
          ...previous,
          ...result.data
        }));
      }

      setSuccess(`Query marked as ${status}.`);
    } catch (err) {
      setError(err.message || 'Status update failed');
    } finally {
      setUpdatingId(null);
    }
  };

  const openReplyDialog = contact => {
    setSelectedContact(contact);
    setReplyMessage('');
    setError('');
    setSuccess('');
  };

  const closeReplyDialog = () => {
    if (replyLoading) return;
    setSelectedContact(null);
    setReplyMessage('');
  };

  const sendReply = async () => {
    if (!replyMessage.trim()) {
      setError('Please enter a reply message.');
      return;
    }

    try {
      setReplyLoading(true);
      setError('');
      setSuccess('');

      const response = await fetch(
        `${API_URL}/${selectedContact._id}/reply`,
        {
          method: 'PATCH',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            message: replyMessage
          })
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send reply');
      }

      setContacts(previous =>
        previous.map(contact =>
          contact._id === selectedContact._id
            ? { ...contact, ...result.data }
            : contact
        )
      );

      setSelectedContact(result.data);
      setReplyMessage('');

      setSuccess(
        result.emailSent
          ? 'Reply saved and email sent successfully.'
          : 'Reply saved, but email could not be sent.'
      );

    } catch (err) {
      setError(err.message || 'Reply sending failed');
    } finally {
      setReplyLoading(false);
    }
  };

  const pendingCount = contacts.filter(
    contact => contact.status === 'Pending'
  ).length;

  const resolvedCount = contacts.filter(
    contact => contact.status === 'Resolved'
  ).length;

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, width: '100%' }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Contact Queries
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            View and manage messages received from users.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<FaSync />}
          onClick={fetchContacts}
          disabled={loading}
        >
          Refresh
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Paper sx={{ p: 2.5, flex: 1, borderRadius: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ bgcolor: '#e3f2fd', p: 1.5, borderRadius: 2 }}>
              <FaEnvelope color="#1976d2" size={22} />
            </Box>
            <Box>
              <Typography color="text.secondary" variant="body2">
                Total Queries
              </Typography>
              <Typography variant="h5" fontWeight={700}>
                {contacts.length}
              </Typography>
            </Box>
          </Stack>
        </Paper>

        <Paper sx={{ p: 2.5, flex: 1, borderRadius: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ bgcolor: '#fff3e0', p: 1.5, borderRadius: 2 }}>
              <FaClock color="#ed6c02" size={22} />
            </Box>
            <Box>
              <Typography color="text.secondary" variant="body2">
                Pending
              </Typography>
              <Typography variant="h5" fontWeight={700}>
                {pendingCount}
              </Typography>
            </Box>
          </Stack>
        </Paper>

        <Paper sx={{ p: 2.5, flex: 1, borderRadius: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ bgcolor: '#e8f5e9', p: 1.5, borderRadius: 2 }}>
              <FaCheckCircle color="#2e7d32" size={22} />
            </Box>
            <Box>
              <Typography color="text.secondary" variant="body2">
                Resolved
              </Typography>
              <Typography variant="h5" fontWeight={700}>
                {resolvedCount}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Stack>

      <Paper sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <Box sx={{ p: 2.5 }}>
          <Typography variant="h6" fontWeight={700}>
            All Contact Messages
          </Typography>
        </Box>

        {loading ? (
          <Box sx={{ py: 7, textAlign: 'center' }}>
            <CircularProgress />
            <Typography color="text.secondary" sx={{ mt: 2 }}>
              Loading contact queries...
            </Typography>
          </Box>
        ) : contacts.length === 0 ? (
          <Box sx={{ py: 7, textAlign: 'center' }}>
            <FaEnvelope size={38} color="#9e9e9e" />
            <Typography variant="h6" sx={{ mt: 2 }}>
              No Contact Queries Found
            </Typography>
            <Typography color="text.secondary">
              New messages from the Contact Us form will appear here.
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#f5f6fa' }}>
                  <TableCell><strong>#</strong></TableCell>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Message</strong></TableCell>
                  <TableCell><strong>Date</strong></TableCell>
                  <TableCell><strong>Status</strong></TableCell>
                  <TableCell><strong>Action</strong></TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {contacts.map((contact, index) => (
                  <TableRow key={contact._id} hover>
                    <TableCell>{index + 1}</TableCell>

                    <TableCell sx={{ fontWeight: 600 }}>
                      {contact.name}
                    </TableCell>

                    <TableCell>{contact.email}</TableCell>

                    <TableCell sx={{ minWidth: 220, maxWidth: 350 }}>
                      <Typography
                        variant="body2"
                        sx={{
                          whiteSpace: 'pre-wrap',
                          overflowWrap: 'anywhere'
                        }}
                      >
                        {contact.message}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ minWidth: 120 }}>
                      {contact.createdAt
                        ? new Date(contact.createdAt).toLocaleDateString('en-IN')
                        : '-'}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={contact.status || 'Pending'}
                        color={
                          contact.status === 'Resolved'
                            ? 'success'
                            : 'warning'
                        }
                        size="small"
                      />
                    </TableCell>

                    <TableCell sx={{ minWidth: 180 }}>
                      <Stack spacing={1}>
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<FaReply />}
                          onClick={() => openReplyDialog(contact)}
                        >
                          View / Reply
                          {contact.replies?.length > 0
                            ? ` (${contact.replies.length})`
                            : ''}
                        </Button>

                        {contact.status === 'Resolved' ? (
                          <Button
                            size="small"
                            variant="outlined"
                            color="warning"
                            disabled={updatingId === contact._id}
                            onClick={() =>
                              updateStatus(contact._id, 'Pending')
                            }
                          >
                            Reopen
                          </Button>
                        ) : (
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            disabled={updatingId === contact._id}
                            onClick={() =>
                              updateStatus(contact._id, 'Resolved')
                            }
                          >
                            {updatingId === contact._id
                              ? 'Updating...'
                              : 'Resolve'}
                          </Button>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Dialog
        open={Boolean(selectedContact)}
        onClose={closeReplyDialog}
        fullWidth
        maxWidth="sm"
      >
        {selectedContact && (
          <>
            <DialogTitle fontWeight={700}>
              Contact Query Details
            </DialogTitle>

            <DialogContent dividers>
              <Typography variant="subtitle2" color="text.secondary">
                Student Name
              </Typography>
              <Typography sx={{ mb: 2 }}>
                {selectedContact.name}
              </Typography>

              <Typography variant="subtitle2" color="text.secondary">
                Email
              </Typography>
              <Typography sx={{ mb: 2 }}>
                {selectedContact.email}
              </Typography>

              <Typography variant="subtitle2" color="text.secondary">
                Original Query
              </Typography>
              <Paper
                variant="outlined"
                sx={{ p: 2, mt: 1, mb: 3, bgcolor: '#f8f9fa' }}
              >
                <Typography sx={{ whiteSpace: 'pre-wrap' }}>
                  {selectedContact.message}
                </Typography>
              </Paper>

              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Reply History
              </Typography>

              {selectedContact.replies?.length > 0 ? (
                <Stack spacing={2} sx={{ mb: 3 }}>
                  {selectedContact.replies.map((reply, index) => (
                    <Paper
                      key={reply._id || index}
                      variant="outlined"
                      sx={{ p: 2 }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        flexWrap="wrap"
                        gap={1}
                      >
                        <Typography fontWeight={700}>
                          {reply.adminName || 'Admin'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {reply.repliedAt
                            ? new Date(reply.repliedAt).toLocaleString('en-IN')
                            : ''}
                        </Typography>
                      </Stack>

                      <Typography
                        sx={{ mt: 1, whiteSpace: 'pre-wrap' }}
                      >
                        {reply.message}
                      </Typography>
                    </Paper>
                  ))}
                </Stack>
              ) : (
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                  No reply has been sent yet.
                </Typography>
              )}

              <Divider sx={{ mb: 2 }} />

              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Send Reply to Student
              </Typography>

              <TextField
                fullWidth
                multiline
                minRows={4}
                label="Write your reply"
                placeholder="Enter your reply here..."
                value={replyMessage}
                onChange={e => setReplyMessage(e.target.value)}
                disabled={replyLoading}
              />

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'block', mt: 1 }}
              >
                Reply will be saved in the LMS and sent to the student's email.
              </Typography>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
              <Button
                onClick={closeReplyDialog}
                color="inherit"
                disabled={replyLoading}
              >
                Close
              </Button>

              <Button
                variant="contained"
                startIcon={<FaReply />}
                onClick={sendReply}
                disabled={replyLoading || !replyMessage.trim()}
              >
                {replyLoading ? 'Sending...' : 'Send Reply'}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default ContactQueries;
