import ConnectDB from "@/dbConfig/dbConfig";
export default async function Home() {
  const ans = await ConnectDB();
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div>
        <h1 className="bg-green-600">Working</h1>
        {JSON.stringify(ans)}
      </div>
    </div>
  );
}
