from flask import Flask, request, jsonify, send_from_directory
import sqlite3
import subprocess
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
DATABASE = Path(__file__).resolve().parent / "student.db"
CPP_ENGINE = BASE_DIR / "cpp" / "student_engine"

app = Flask(__name__)


# Database connection
def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


# Create database tables
def initialize_database():
    connection = get_db()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS profile (
            id INTEGER PRIMARY KEY,
            name TEXT,
            university TEXT,
            degree TEXT,
            semester TEXT
        )
    """)

    connection.execute("""
        CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            due_date TEXT
        )
    """)

    connection.execute("""
        CREATE TABLE IF NOT EXISTS assignments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            subject TEXT,
            due_date TEXT
        )
    """)

    connection.commit()
    connection.close()


# Connect Python with C++ engine
def run_cpp(*arguments):
    result = subprocess.run(
        [str(CPP_ENGINE), *map(str, arguments)],
        capture_output=True,
        text=True,
        check=True
    )
    return result.stdout.strip()


# Website home page
@app.route("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


# Serve website files
@app.route("/<path:filename>")
def frontend_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)


# Student profile
@app.route("/api/profile", methods=["GET", "POST"])
def profile():
    connection = get_db()

    if request.method == "POST":
        data = request.get_json() or {}

        connection.execute("""
            INSERT OR REPLACE INTO profile
            (id, name, university, degree, semester)
            VALUES (1, ?, ?, ?, ?)
        """, (
            data.get("name", ""),
            data.get("university", ""),
            data.get("degree", ""),
            data.get("semester", "")
        ))

        connection.commit()
        connection.close()
        return jsonify({"message": "Profile saved successfully!"})

    row = connection.execute(
        "SELECT * FROM profile WHERE id = 1"
    ).fetchone()

    connection.close()

    return jsonify(dict(row) if row else {})


# Study planner tasks
@app.route("/api/tasks", methods=["GET", "POST"])
def tasks():
    connection = get_db()

    if request.method == "POST":
        data = request.get_json() or {}
        title = data.get("title", "").strip()

        if not title:
            connection.close()
            return jsonify({"error": "Task title is required"}), 400

        connection.execute(
            "INSERT INTO tasks (title, due_date) VALUES (?, ?)",
            (title, data.get("due_date", ""))
        )

        connection.commit()
        connection.close()
        return jsonify({"message": "Task added successfully!"})

    rows = connection.execute(
        "SELECT * FROM tasks ORDER BY id DESC"
    ).fetchall()

    connection.close()
    return jsonify([dict(row) for row in rows])


# Delete task
@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    connection = get_db()
    connection.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    connection.commit()
    connection.close()

    return jsonify({"message": "Task deleted successfully!"})


# Assignments
@app.route("/api/assignments", methods=["GET", "POST"])
def assignments():
    connection = get_db()

    if request.method == "POST":
        data = request.get_json() or {}
        title = data.get("title", "").strip()

        if not title:
            connection.close()
            return jsonify({"error": "Assignment title is required"}), 400

        connection.execute("""
            INSERT INTO assignments (title, subject, due_date)
            VALUES (?, ?, ?)
        """, (
            title,
            data.get("subject", ""),
            data.get("due_date", "")
        ))

        connection.commit()
        connection.close()
        return jsonify({"message": "Assignment added successfully!"})

    rows = connection.execute(
        "SELECT * FROM assignments ORDER BY id DESC"
    ).fetchall()

    connection.close()
    return jsonify([dict(row) for row in rows])


# Delete assignment
@app.route("/api/assignments/<int:assignment_id>", methods=["DELETE"])
def delete_assignment(assignment_id):
    connection = get_db()
    connection.execute(
        "DELETE FROM assignments WHERE id = ?",
        (assignment_id,)
    )
    connection.commit()
    connection.close()

    return jsonify({"message": "Assignment deleted successfully!"})


# C++ percentage calculator
@app.route("/api/percentage", methods=["POST"])
def percentage():
    data = request.get_json() or {}

    try:
        result = run_cpp(
            "percentage",
            data.get("obtained", 0),
            data.get("total", 0)
        )

        if "|" not in result:
            return jsonify({"error": result}), 400

        value, grade = result.split("|", 1)

        return jsonify({
            "percentage": float(value),
            "grade": grade
        })

    except Exception as error:
        return jsonify({"error": str(error)}), 500


# C++ study assistant
@app.route("/api/study", methods=["POST"])
def study():
    data = request.get_json() or {}

    try:
        result = run_cpp(
            "study",
            data.get("subject", ""),
            data.get("mode", "")
        )

        return jsonify({"content": result})

    except Exception as error:
        return jsonify({"error": str(error)}), 500


# C++ quiz calculator
@app.route("/api/quiz", methods=["POST"])
def quiz():
    data = request.get_json() or {}

    try:
        result = run_cpp(
            "quiz",
            data.get("correct", 0),
            data.get("total", 0)
        )

        return jsonify({"score": float(result)})

    except Exception as error:
        return jsonify({"error": str(error)}), 500


initialize_database()

if __name__ == "__main__":
    print("Smart Student Survival Assistant Backend is running!")
    app.run(host="0.0.0.0", port=int(__import__("os").environ.get("PORT", 10000)), debug=False)