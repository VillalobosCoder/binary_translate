export default function ToastMessage(props: { message: string }) {
  return (
    <div className="fixed top-3 right-4 bg-emerald-500 transition-all transform text-slate-100 px-4 py-2 rounded-md shadow-lg">
      {props.message}
    </div>
  );
}