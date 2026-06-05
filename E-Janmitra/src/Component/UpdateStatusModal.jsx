import React, { useState } from 'react';
import { X, Loader, CheckCircle, AlertTriangle } from 'lucide-react';
import axios from 'axios';

const UpdateStatusModal = ({ complaint, onClose, onUpdateSuccess }) => {
    // Current status from the complaint object
    const currentStatus = complaint?.status || 'Pending';
    
    // State to hold the new status selected by the department user
    const [newStatus, setNewStatus] = useState(currentStatus);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (!complaint) return null; // Safety check

    // Available status options for department users
    const statusOptions = ['In Progress', 'Resolved', 'Rejected'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        // Check if the status has actually changed
        if (newStatus === currentStatus) {
            setError('Please select a different status to update.');
            setIsSubmitting(false);
            return;
        }

        try {
            // 🎯 API Call to update the complaint status
            const response = await axios.put(`/api/complaints/status-update`, {
                complaintId: complaint.id, // Assuming the complaint object has a unique 'id'
                newStatus: newStatus
            });

            // Check if the update was successful
            if (response.data.success) {
                onUpdateSuccess(complaint.id, newStatus);
                onClose(); // Close the modal on success
            } else {
                setError(response.data.message || 'Status update failed.');
            }

        } catch (err) {
            console.error('Update Status Error:', err);
            setError(err.response?.data?.message || 'Server error while updating status.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 relative">
                
                {/* Modal Header */}
                <div className="flex justify-between items-center border-b pb-3 mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                        <CheckCircle size={24} className="text-blue-500 mr-2" />
                        Update Complaint Status
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={24} />
                    </button>
                </div>
                
                {/* Complaint Details */}
                <div className="mb-4 space-y-2 text-sm text-gray-700 p-3 bg-gray-50 rounded-lg border">
                    <p><strong>Ref. ID:</strong> <span className="font-semibold text-blue-700">{complaint.id}</span></p>
                    <p><strong>Category:</strong> {complaint.category}</p>
                    <p><strong>Location:</strong> {complaint.location}</p>
                    <p><strong>Description:</strong> {complaint.description}</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Current Status: <span className="font-bold text-yellow-600">{currentStatus}</span>
                        </label>
                        <label htmlFor="newStatus" className="block text-sm font-medium text-gray-700 mb-2">
                            Select New Status:
                        </label>
                        <select
                            id="newStatus"
                            value={newStatus}
                            onChange={(e) => setNewStatus(e.target.value)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md shadow-sm"
                            required
                        >
                            <option value={currentStatus} disabled>-- Select Status --</option>
                            {statusOptions.map(status => (
                                <option 
                                    key={status} 
                                    value={status} 
                                    disabled={status === currentStatus} // Prevent selecting the same status
                                >
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>

                    {error && (
                        <div className="flex items-center p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg" role="alert">
                            <AlertTriangle size={16} className="mr-2"/>
                            <span className="font-medium">{error}</span>
                        </div>
                    )}

                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                            disabled={isSubmitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${
                                isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                            }`}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <span className="flex items-center">
                                    <Loader size={16} className="animate-spin mr-2" />
                                    Updating...
                                </span>
                            ) : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateStatusModal;