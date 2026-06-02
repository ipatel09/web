export default function RecentInquiriesTable({ inquiries }) {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b">
        <h3 className="text-lg font-semibold">Recent Inquiries</h3>
      </div>
      <div className="p-6">
        <p className="text-gray-500">No recent inquiries.</p>
      </div>
    </div>
  );
}
