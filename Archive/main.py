from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Map frontend names to DB columns
frontend_to_db_column = {
    "General Resilience Score": "GRS",
    "Citizenship": "CS",
    "Critical Thinking": "CT",
    "Empathy": "E",
    "Gratitude": "GR",
    "Grit": "G",
    "Honesty": "H",
    "Mentorship": "MS",
    "Perseverance": "PER",
    "Problem Solving": "PS",
    "Responsibility": "RP",
    "Responsible Decision Making": "RDM",
    "Self-Awareness": "SA",
    "Self-Management": "SM",
}
@app.route('/get_resilience_data', methods=['GET'])
def get_resilience_data():
    comparison = request.args.get('comparison')
    category = request.args.get('category')
    year = request.args.get('year')

    db_column = frontend_to_db_column.get(category, "GRS")  # fallback to GRS

    # Make table name dynamic
    table_name = f"resilience_scores{year}"

    conn = sqlite3.connect("ServerDatabase.db")
    cursor = conn.cursor()

    if comparison == "Entire Sample":
        query = f"SELECT category, {db_column} FROM {table_name} WHERE category = 'Entire Sample'"
    elif comparison == "Gender Comparisons":
        query = f"SELECT category, {db_column} FROM {table_name} WHERE category IN ('Male', 'Female')"
    elif comparison == "Grade Comparisons":
        query = f"SELECT category, {db_column} FROM {table_name} WHERE category IN ('9th Grade', '10th Grade', '11th Grade', '12th Grade')"
    elif comparison == "Race/Ethnicity Comparisons":
        query = f"SELECT category, {db_column} FROM {table_name} WHERE category IN ('Hispanic', 'White', 'African American/Black', 'Asian', 'American Indian or Alaskan Native', 'Native Hawaiian or Other Pacific Islander', 'Multiracial')"
    else:
        conn.close()
        return jsonify({"labels": [], "values": []})

    try:
        cursor.execute(query)
        rows = cursor.fetchall()
    except sqlite3.Error as e:
        print("Database error:", e)
        conn.close()
        return jsonify({"labels": [], "values": []})
    conn.close()

    labels = [row[0] for row in rows]
    values = [row[1] if row[1] is not None else 0 for row in rows]

    return jsonify({"labels": labels, "values": values})

@app.route('/api/data/<table_name>', methods=['GET'])
def get_table_data(table_name):
    try:
        conn = sqlite3.connect('ServerDatabase.db')
        cursor = conn.cursor()

        # Check if table exists
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name=?", (table_name,))
        table_exists = cursor.fetchone()
        if not table_exists:
            print("Table does not exsist")
            return jsonify({'error': f'Table {table_name} does not exist.'}), 404

        # Fetch column names dynamically (except for 'category')
        cursor.execute(f"PRAGMA table_info({table_name})")
        table_info = cursor.fetchall()
        columns = [info[1] for info in table_info if info[1] != 'category']

        # Now fetch the data
        columns_str = ", ".join([f"[{col}]" for col in columns])
        query = f"SELECT category, {columns_str} FROM {table_name}"
        cursor.execute(query)
        rows = cursor.fetchall()

        # Prepare the response dynamically
        result = []
        for row in rows:
            category = row[0]
            values = row[1:]
            data_dict = dict(zip(columns, values))
            data_dict["category"] = category
            result.append(data_dict)
        print(result)
        return jsonify(result), 200

    except Exception as e:
        print(e)
        return jsonify({'error': str(e)}), 500

    finally:
        conn.close()


if __name__ == '__main__':
    app.run(debug=True, port=5000 , host='0.0.0.0')
