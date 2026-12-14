<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    // Ambil semua task milik user yang login
    public function index(Request $request)
    {
        return response()->json($request->user()->tasks()->latest()->get());
    }

    // Tambah task baru
    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required',
            'priority' => 'in:tinggi,sedang,rendah',
        ]);

        $task = $request->user()->tasks()->create($data);

        return response()->json($task, 201);
    }

    // Update task (ubah judul, priority, atau centang is_done)
    public function update(Request $request, Task $task)
    {
        if ($task->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Akses ditolak'], 403);
        }

        $data = $request->validate([
            'title' => 'sometimes|required',
            'priority' => 'sometimes|in:tinggi,sedang,rendah',
            'is_done' => 'sometimes|boolean',
        ]);

        $task->update($data);

        return response()->json($task);
    }

    // Hapus task
    public function destroy(Request $request, Task $task)
    {
        if ($task->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Akses ditolak'], 403);
        }

        $task->delete();

        return response()->json(['message' => 'Task dihapus']);
    }
}