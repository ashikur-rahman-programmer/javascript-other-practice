/**
 * const user = {
  role: "editor",
  permissions: ["read", "update"]
};
🎯 Task
👉 Loop + condition ব্যবহার করে বের করো:

admin → all access

editor → read + update

viewer → only read
 */

const user = {
  role: "editor",
  Permissions: ["read", "update"],
};
let perRead = user.Permissions.includes("read");
let perUpdate = user.Permissions.includes("update");

if (user.role === "admin") {
  console.log("All access granted");
} else if (user.role === "editor") {
  if (perRead && perUpdate) {
    console.log("Editor access: read + update");
  } else {
    console.log("Permission missing for editor");
  }
} else if (user.role === "viewer") {
  if (perRead) {
    console.log("Viewer access: only read ");
  } else {
    console.log("Permission missing for viewer");
  }
} else {
  console.log("No valid role found");
}
