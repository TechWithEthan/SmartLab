from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import parse_qs
from users import USERS

PORT = 8000


class MyServer(BaseHTTPRequestHandler):

    # -------------------
    # GET REQUESTS
    # -------------------
    def do_GET(self):

        # HOME PAGE
        if self.path == "/" or self.path == "/index.html":
            self.show_file("index.html", "text/html")

        # LOGIN PAGE
        elif self.path == "/login.html":
            self.show_file("login.html", "text/html")

        # ADMIN PAGE
        elif self.path == "/admin.html":
            self.show_file("admin.html", "text/html")

        # STAFF PAGE
        elif self.path == "/staff.html":
            self.show_file("staff.html", "text/html")

        # DIRECTOR PAGE
        elif self.path == "/Director.html":
            self.show_file("Director.html", "text/html")

        # =========================
        # CSS FILES
        # =========================
        elif self.path == "/login.css":
            self.show_file("login.css", "text/css")

        elif self.path == "/style.css":
            self.show_file("style.css", "text/css")

        elif self.path == "/staff.css":
            self.show_file("staff.css", "text/css")

        elif self.path == "/admin.css":
            self.show_file("admin.css", "text/css")

        elif self.path == "/Director.css":
            self.show_file("Director.css", "text/css")

        # =========================
        # JAVASCRIPT FILES
        # =========================
        elif self.path == "/script.js":
            self.show_file("script.js", "application/javascript")

        # =========================
        # IMAGE FILES
        # =========================
        elif self.path.endswith(".png"):
            self.show_file(self.path[1:], "image/png")

        elif self.path.endswith(".jpg") or self.path.endswith(".jpeg"):
            self.show_file(self.path[1:], "image/jpeg")

        elif self.path.endswith(".gif"):
            self.show_file(self.path[1:], "image/gif")

        elif self.path.endswith(".svg"):
            self.show_file(self.path[1:], "image/svg+xml")

        # =========================
        # NOT FOUND
        # =========================
        else:
            self.send_error(404, "Not Found")

    # -------------------
    # POST REQUESTS
    # -------------------
    def do_POST(self):

        if self.path == "/login":

            try:
                length = int(self.headers.get("Content-Length", 0))
                data = self.rfile.read(length).decode()
                form = parse_qs(data)

                username = form.get("username", [""])[0].strip()
                password = form.get("password", [""])[0]

                if (
                    username in USERS and
                    USERS[username]["password"] == password
                ):

                    redirect_page = USERS[username]["redirect"]

                    self.send_response(200)
                    self.send_header("Content-type", "text/html")
                    self.end_headers()

                    success_html = f"""
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Login Success</title>

<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>

<link rel="stylesheet"
href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css"/>
</head>

<body style="background:#0f172a;">

<script>

Swal.fire({{
    icon:'success',
    title:'Login Successful',
    html:'<b>Welcome {username}</b><br><br>Access Granted',
    confirmButtonText:'Continue',
    confirmButtonColor:'#16a34a',
    background:'#0f172a',
    color:'#fff'
}}).then(() => {{
    window.location.href='/{redirect_page}';
}});

</script>

</body>
</html>
"""
                    self.wfile.write(success_html.encode())

                else:

                    self.send_response(200)
                    self.send_header("Content-type", "text/html")
                    self.end_headers()

                    self.wfile.write(b"""
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Access Denied</title>

<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>

<body style="background:#0f172a;">

<script>

Swal.fire({
    icon:'error',
    title:'Access Denied',
    html:'<b>Wrong Username or Password</b><br><br>Please try again',
    confirmButtonText:'Try Again',
    confirmButtonColor:'#2563eb',
    background:'#0f172a',
    color:'#fff'
}).then(() => {
    window.location.href='/login.html';
});

</script>

</body>
</html>
""")

            except Exception as e:
                self.send_error(500, f"Server Error: {str(e)}")

        else:
            self.send_error(404, "Not Found")

    # -------------------
    # FILE READER
    # -------------------
    def show_file(self, filename, content_type):

        try:
            with open(filename, "rb") as file:

                self.send_response(200)
                self.send_header("Content-type", content_type)
                self.end_headers()

                self.wfile.write(file.read())

        except FileNotFoundError:
            self.send_error(404, f"File Not Found: {filename}")

    # -------------------
    # HIDE LOGS
    # -------------------
    def log_message(self, format, *args):
        return


# -------------------
# START SERVER
# -------------------
if __name__ == "__main__":

    print("=" * 50)
    print("SMART LAB SERVER RUNNING")
    print("=" * 50)
    print(f"Home Page : http://localhost:{PORT}")
    print(f"Login Page: http://localhost:{PORT}/login.html")
    print("=" * 50)

    server = HTTPServer(
        ("localhost", PORT),
        MyServer
    )

    try:
        server.serve_forever()

    except KeyboardInterrupt:
        print("\nServer Stopped")
        server.server_close()