export default function UnauthorizedPage() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-sm shadow-md text-center">
        <h1 className="text-3xl font-bold text-red-500 mb-4">Unauthorized</h1>
        <p className="text-gray-600">
          আপনি এই পেইজে প্রবেশ করতে পারবেন না। অনুগ্রহ করে লগইন করুন।
        </p>
      </div>
    </div>
  )
}
