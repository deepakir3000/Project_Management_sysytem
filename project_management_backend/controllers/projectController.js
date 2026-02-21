import dbPool from "../config.db.js";

export const createProject = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const [result] = await dbPool.query(
      `INSERT INTO projects 
      (user_id, title, description, status, priority) 
      VALUES (?, ?, ?, ?, ?)`,
      [
        req.user.id,
        title,
        description || null,
        status || "pending",
        priority || "medium",
      ]
    );

    res.status(201).json({
      message: "Project created successfully",
      projectId: result.insertId,
    });
  } catch (error) {
    console.error("Create Project Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const [project] = await dbPool.query(
      "SELECT * FROM projects WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    );

    if (project.length === 0) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project[0]);
  } catch (error) {
    console.error("Get Project Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProject = async (req, res) => {
  try {
    const { title, description, status, priority } = req.body;

    const [result] = await dbPool.query(
      `UPDATE projects 
       SET title=?, description=?, status=?, priority=? 
       WHERE id=? AND user_id=?`,
      [title, description, status, priority, req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Project not found or unauthorized" });
    }

    res.json({ message: "Project updated successfully" });
  } catch (error) {
    console.error("Update Project Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const [result] = await dbPool.query(
      "DELETE FROM projects WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Project not found or unauthorized" });
    }

    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("Delete Project Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getProjects = async (req, res) => {
  try {
    const { status, priority } = req.query;

    let query = "SELECT * FROM projects WHERE user_id = ?";
    let values = [req.user.id];

    if (status) {
      query += " AND status = ?";
      values.push(status);
    }

    if (priority) {
      query += " AND priority = ?";
      values.push(priority);
    }

    const [projects] = await dbPool.query(query, values);

    res.json(projects);
  } catch (error) {
    console.error("Get Projects Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};