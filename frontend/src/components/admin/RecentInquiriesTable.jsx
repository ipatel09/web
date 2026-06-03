import Table from '../ui/Table';
import Badge from '../ui/Badge';

const statusVariant = {
  new: 'warning',
  contacted: 'info',
  quoted: 'default',
  closed: 'success',
};

export default function RecentInquiriesTable({ inquiries }) {
  const items = inquiries?.length ? inquiries : [];

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b">
        <h3 className="text-lg font-semibold">Recent Inquiries</h3>
      </div>
      <div className="p-6">
        {items.length === 0 ? (
          <p className="text-gray-500">No recent inquiries.</p>
        ) : (
          <Table>
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.map((inquiry) => (
                <tr key={inquiry._id}>
                  <td className="px-4 py-3 text-sm text-gray-900">{inquiry.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{inquiry.email}</td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[inquiry.status] || 'default'}>
                      {inquiry.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </div>
    </div>
  );
}
