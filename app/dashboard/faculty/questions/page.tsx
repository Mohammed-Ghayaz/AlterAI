import { getQuestions } from "@/app/actions/questions";
import Link from "next/link";
import { Plus } from "lucide-react";

export default async function QuestionBankPage() {
    const questions = await getQuestions();

    return (
        <div className="p-8 bg-gray-900 min-h-screen text-white">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white">Question Bank</h1>
                    <p className="text-gray-400 mt-1">Manage coding problems and snippet tasks</p>
                </div>
                <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-md font-medium transition-colors">
                    <Plus size={20} />
                    Create Question
                </button>
            </div>

            <div className="grid gap-4">
                {questions.length === 0 ? (
                    <div className="text-center py-12 bg-gray-800 rounded-lg border border-gray-700">
                        <p className="text-gray-400">No questions found. Create your first one.</p>
                    </div>
                ) : (
                    questions.map((q) => (
                        <div key={q.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-indigo-500 transition-colors">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-xl font-semibold">{q.title}</h3>
                                    <div className="flex gap-2 mt-2">
                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${q.difficulty === 'EASY' ? 'bg-green-900 text-green-300' :
                                                q.difficulty === 'MEDIUM' ? 'bg-yellow-900 text-yellow-300' :
                                                    'bg-red-900 text-red-300'
                                            }`}>
                                            {q.difficulty}
                                        </span>
                                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-900 text-blue-300">
                                            {q.type}
                                        </span>
                                    </div>
                                </div>
                                <div className="text-sm text-gray-500">
                                    {q.points} pts
                                </div>
                            </div>
                            <p className="mt-3 text-gray-400 line-clamp-2">{q.description}</p>
                            <div className="mt-4 flex gap-2">
                                {q.tags.split(',').map((tag) => (
                                    <span key={tag} className="text-xs text-gray-500 bg-gray-900 px-2 py-1 rounded">
                                        #{tag.trim()}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
