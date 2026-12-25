import { useCallback, useEffect, useState } from "react";

import { useLocation, Link } from "react-router-dom";

import { useAuth } from "../context/useAuth";

import {

  getAllIssues,

  createIssue,

  updateIssue,

  deleteIssue,

} from "../services/issueService";



import {

  LayoutDashboard,

  ClipboardList,

  Search,

  User,

  LogOut,

  RefreshCw,

  Plus,

  Pencil,

  Trash2,

  Filter,

} from "lucide-react";



function Dashboard() {

  const { username, role, isAdmin, logout } = useAuth();

  const location = useLocation();



  const [issues, setIssues] = useState([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("ALL");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [message, setMessage] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [editData, setEditData] = useState({});



  const initialFormData = {

    title: "",

    description: "",

    status: "OPEN",

    priority: "MEDIUM",

    assignedTo: "",

  };



  const [formData, setFormData] = useState(initialFormData);



  // Load all issues
  const loadIssues = useCallback(async (showLoading = false) => {
    if (showLoading) {
      setLoading(true);
      setError("");
    }

    try {
      const data = await getAllIssues();
      setIssues(data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load issues."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    getAllIssues()
      .then((data) => {
        if (isMounted) {
          setIssues(data);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(
            err.response?.data?.message || "Unable to load issues."
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);
  // Scroll to the correct section when sidebar navigation changes

  useEffect(() => {

    if (location.hash === "#issues") {

      document.getElementById("issues")?.scrollIntoView({

        behavior: "smooth",

        block: "start",

      });

    } else {

      window.scrollTo({

        top: 0,

        behavior: "smooth",

      });

    }

  }, [location.hash]);



  // Handle create form changes

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };



  // Create issue

  const handleCreateIssue = async (e) => {

    e.preventDefault();

    setError("");

    setMessage("");



    try {

      await createIssue(formData);

      setMessage("Issue created successfully!");

      setFormData(initialFormData);

      await loadIssues();

    } catch (err) {

      setError(

        err.response?.data?.message ||

        "Unable to create issue. Check your permissions."

      );

    }

  };



  // Start editing an issue

  const handleEditClick = (issue) => {

    setEditingId(issue.id);



    setEditData({

      title: issue.title,

      description: issue.description,

      status: issue.status,

      priority: issue.priority,

      assignedTo: issue.assignedTo || "",

    });



    setMessage("");

    setError("");

  };



  // Handle edit form changes

  const handleEditChange = (e) => {

    setEditData({

      ...editData,

      [e.target.name]: e.target.value,

    });

  };



  // Update issue

  const handleUpdateIssue = async (e) => {

    e.preventDefault();

    setError("");

    setMessage("");



    try {

      await updateIssue(editingId, editData);

      setMessage("Issue updated successfully!");

      setEditingId(null);

      setEditData({});

      await loadIssues();

    } catch (err) {

      setError(

        err.response?.data?.message ||

        "Unable to update issue."

      );

    }

  };



  // Cancel editing

  const handleCancelEdit = () => {

    setEditingId(null);

    setEditData({});

    setError("");

  };



  // Delete issue

  const handleDeleteIssue = async (id) => {

    const confirmDelete = window.confirm(

      "Are you sure you want to delete this issue?"

    );



    if (!confirmDelete) return;



    setError("");

    setMessage("");



    try {

      await deleteIssue(id);

      setMessage("Issue deleted successfully!");

      await loadIssues();

    } catch (err) {

      setError(

        err.response?.data?.message ||

        "Unable to delete issue."

      );

    }

  };



  // Search and filter issues

  const filteredIssues = issues.filter((issue) => {

    const matchesSearch = issue.title

      .toLowerCase()

      .includes(search.toLowerCase());



    const matchesStatus =

      statusFilter === "ALL" ||

      issue.status === statusFilter;



    return matchesSearch && matchesStatus;

  });



  return (

    <div className="dashboard-layout">



      {/* Sidebar */}

      <aside className="sidebar">



        <div className="sidebar-brand">

          <ClipboardList size={27} />

          <span>IssueTracker</span>

        </div>



        {/* Functional sidebar navigation */}

        <nav className="sidebar-nav">



          <Link

            to="/dashboard"

            className={`nav-item ${

              location.hash === "" ? "active" : ""

            }`}

          >

            <LayoutDashboard size={19} />

            <span>Dashboard</span>

          </Link>



          <Link

            to="/dashboard#issues"

            className={`nav-item ${

              location.hash === "#issues" ? "active" : ""

            }`}

          >

            <ClipboardList size={19} />

            <span>All Issues</span>

          </Link>



        </nav>



        {/* User profile */}

        <div className="sidebar-bottom">



          <div className="profile-icon">

            <User size={22} />

          </div>



          <div>

            <strong>{username || "User"}</strong>

            <p>{role || "User"}</p>

          </div>



        </div>



        {/* Logout */}

        <button

          className="logout-button"

          onClick={logout}

        >

          <LogOut size={18} />

          Logout

        </button>



      </aside>



      {/* Main dashboard */}

      <main className="dashboard-main" id="top">



        {/* Header */}

        <header className="dashboard-header">



          <div>

            <h1>Dashboard</h1>

            <p>

              Welcome back, {username || "User"}!

              {" "}Manage your issues here.

            </p>

          </div>



          <button

            className="refresh-button"

            onClick={() => loadIssues(true)}

            disabled={loading}

          >

            <RefreshCw size={17} />

            {loading ? "Refreshing..." : "Refresh Issues"}

          </button>



        </header>



        {/* Messages */}

        {message && (

          <div className="success-message">

            {message}

          </div>

        )}



        {error && (

          <div className="error-message">

            {error}

          </div>

        )}



        {/* Admin Create Issue Section */}

        {isAdmin && (

          <section className="create-section">



            <div className="section-heading">

              <Plus size={22} />

              <h2>Create New Issue</h2>

            </div>



            <form onSubmit={handleCreateIssue}>



              <div>

                <label>Title</label>

                <input

                  name="title"

                  value={formData.title}

                  onChange={handleChange}

                  placeholder="Enter issue title"

                  required

                />

              </div>



              <div>

                <label>Description</label>

                <textarea

                  name="description"

                  value={formData.description}

                  onChange={handleChange}

                  placeholder="Describe the issue"

                  required

                />

              </div>



              <div className="form-row">



                <div>

                  <label>Status</label>

                  <select

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                  >

                    <option value="OPEN">Open</option>

                    <option value="IN_PROGRESS">In Progress</option>

                    <option value="CLOSED">Closed</option>

                  </select>

                </div>



                <div>

                  <label>Priority</label>

                  <select

                    name="priority"

                    value={formData.priority}

                    onChange={handleChange}

                  >

                    <option value="LOW">Low</option>

                    <option value="MEDIUM">Medium</option>

                    <option value="HIGH">High</option>

                  </select>

                </div>



              </div>



              <div>

                <label>Assigned To</label>

                <input

                  name="assignedTo"

                  value={formData.assignedTo}

                  onChange={handleChange}

                  placeholder="Enter assignee"

                />

              </div>



              <button

                type="submit"

                className="primary-button"

              >

                <Plus size={17} />

                Create Issue

              </button>



            </form>

          </section>

        )}



        {/* Issues Section */}

        <section className="issues-section" id="issues">



          <div className="issues-heading">



            <div>

              <h2>Issue Dashboard</h2>

              <p>View and manage all reported issues.</p>

            </div>



            <span className="issue-count">

              {filteredIssues.length} Issues

            </span>



          </div>



          {/* Search and Filter */}

          <div className="filter-bar">



            <div className="search-box">

              <Search size={19} />



              <input

                type="text"

                placeholder="Search issues by title..."

                value={search}

                onChange={(e) => setSearch(e.target.value)}

              />

            </div>



            <div className="status-filter">

              <Filter size={18} />



              <select

                value={statusFilter}

                onChange={(e) => setStatusFilter(e.target.value)}

              >

                <option value="ALL">All Statuses</option>

                <option value="OPEN">Open</option>

                <option value="IN_PROGRESS">In Progress</option>

                <option value="CLOSED">Closed</option>

              </select>

            </div>



          </div>



          {/* Loading */}

          {loading && (

            <p className="empty-message">

              Loading issues...

            </p>

          )}



          {/* No issues */}

          {!loading && !error && filteredIssues.length === 0 && (

            <p className="empty-message">

              No matching issues found.

            </p>

          )}



          {/* Issue Cards */}

          {!loading && (

            <div className="issue-list">



              {filteredIssues.map((issue) => (



                <div className="issue-card" key={issue.id}>



                  {editingId === issue.id ? (



                    /* Edit Form */

                    <form onSubmit={handleUpdateIssue}>



                      <div className="section-heading">

                        <Pencil size={19} />

                        <h2>Edit Issue #{issue.id}</h2>

                      </div>



                      <div>

                        <label>Title</label>

                        <input

                          name="title"

                          value={editData.title}

                          onChange={handleEditChange}

                          required

                        />

                      </div>



                      <div>

                        <label>Description</label>

                        <textarea

                          name="description"

                          value={editData.description}

                          onChange={handleEditChange}

                          required

                        />

                      </div>



                      <div className="form-row">



                        <div>

                          <label>Status</label>

                          <select

                            name="status"

                            value={editData.status}

                            onChange={handleEditChange}

                          >

                            <option value="OPEN">Open</option>

                            <option value="IN_PROGRESS">In Progress</option>

                            <option value="CLOSED">Closed</option>

                          </select>

                        </div>



                        <div>

                          <label>Priority</label>

                          <select

                            name="priority"

                            value={editData.priority}

                            onChange={handleEditChange}

                          >

                            <option value="LOW">Low</option>

                            <option value="MEDIUM">Medium</option>

                            <option value="HIGH">High</option>

                          </select>

                        </div>



                      </div>



                      <div>

                        <label>Assigned To</label>

                        <input

                          name="assignedTo"

                          value={editData.assignedTo}

                          onChange={handleEditChange}

                        />

                      </div>



                      <div className="issue-actions">



                        <button

                          type="submit"

                          className="primary-button"

                        >

                          Save Changes

                        </button>



                        <button

                          type="button"

                          className="cancel-button"

                          onClick={handleCancelEdit}

                        >

                          Cancel

                        </button>



                      </div>



                    </form>



                  ) : (



                    /* Issue Details */

                    <>



                      <div className="issue-card-header">

                        <span className="issue-id">

                          ISSUE #{issue.id}

                        </span>

                      </div>



                      <h3>{issue.title}</h3>



                      <p className="issue-description">

                        {issue.description}

                      </p>



                      <div className="issue-details">



                        <span

                          className={`status-badge ${issue.status.toLowerCase()}`}

                        >

                          {issue.status.replace("_", " ")}

                        </span>



                        <span

                          className={`priority-badge ${issue.priority.toLowerCase()}`}

                        >

                          {issue.priority} Priority

                        </span>



                      </div>



                      <div className="issue-footer">



                        <span>

                          <User size={16} />

                          {issue.assignedTo || "Unassigned"}

                        </span>



                        <div className="issue-actions">



                          <button

                            className="edit-button"

                            onClick={() => handleEditClick(issue)}

                          >

                            <Pencil size={15} />

                            Edit

                          </button>



                          {isAdmin && (

                            <button

                              className="delete-button"

                              onClick={() => handleDeleteIssue(issue.id)}

                            >

                              <Trash2 size={15} />

                              Delete

                            </button>

                          )}



                        </div>



                      </div>



                    </>



                  )}



                </div>



              ))}



            </div>

          )}



        </section>



      </main>



    </div>

  );

}



export default Dashboard;
