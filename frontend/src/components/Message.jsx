// Success or error box shown above a page's content
export default function Message({ text, isError = true }) {
  if (!text) return null;
  return (
    <div className={`mb-4 px-4 py-3 rounded text-sm ${isError ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
      {text}
    </div>
  );
}
