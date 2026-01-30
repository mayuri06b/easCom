export default function loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-black"></div>
      <p className="m-3">Please wait we are loading the page...</p>
    </div>
  );
}