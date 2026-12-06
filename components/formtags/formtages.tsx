export default function Formtage() {
    return (
        <div>
            <form>

                <div className="grid gap-4 grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="tags" className="text-sm font-semibold text-slate-700">
                            name tags<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="tags"
                            name="tags"
                            placeholder="กรุณาเพิ่มแท็ก"
                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="slug" className="text-sm font-semibold text-slate-700">
                            slug<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="slug"
                            name="slug"
                            placeholder="กรุณาเพิ่มslug"
                            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        />
                    </div>
                </div>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="tags" className="text-sm font-semibold text-slate-700">
                        รายละเอียดคำอธิบายของแท็ก<span className="text-red-500">*</span>
                    </label>
                    <textarea
                        id="tags"
                        name="tags"
                        rows={5}
                        placeholder="กรุณาเพิ่มแท็ก"
                        className="w-full px-3.5 resize-none py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    >
                    </textarea>
                </div>
                <div className="flex justify-end px-2 py-4">
                    <button
                        type="button"
                        className="w-full sm:w-auto px-5 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium rounded-lg text-sm transition-all text-center"
                    >
                        ยกเลิก
                    </button>
                </div>
                
            </form>
        </div>
    )
}