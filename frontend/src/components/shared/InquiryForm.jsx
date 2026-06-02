export default function InquiryForm({ productName }) {
  return (
    <form>
      <p>Inquiry Form{productName ? ` — ${productName}` : ''}</p>
    </form>
  );
}
