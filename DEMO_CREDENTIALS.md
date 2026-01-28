# Demo Credentials

Use these credentials to test different roles in the PBL Management System.

## Quick Access

### Student Account

```
Email: rahul.sharma@student.edu
Role: Student
```

**Features Available:**

- View team and project information
- Track evaluation sessions
- Monitor mentor meetings
- Upload submissions (UI)
- View feedback and status

### Faculty Account

```
Email: amit.kumar@faculty.edu
Role: Faculty
```

**Features Available:**

- Manage allocated teams
- Start/end evaluation sessions
- Conduct mentor meetings
- Review submissions
- Mark attendance
- Provide feedback

### Admin Account

```
Email: admin@edu.in
Role: Admin
```

**Features Available:**

- System-wide analytics
- Faculty allocation management
- Team management
- Schedule oversight
- Reports and statistics
- System health monitoring

## Additional Test Accounts

### More Students

```
Email: priya.patel@student.edu
Role: Student
Team: Team Alpha

Email: arjun.reddy@student.edu
Role: Student
Team: Team Beta

Email: sneha.iyer@student.edu
Role: Student
Team: Team Beta
```

### More Faculty

```
Email: sunita.verma@faculty.edu
Role: Faculty
Department: Computer Science

Email: rajesh.gupta@faculty.edu
Role: Faculty
Department: Information Technology
```

## Login Instructions

1. Navigate to http://localhost:3000
2. Click "Get Started" or go directly to http://localhost:3000/login
3. Enter one of the emails above
4. Select the corresponding role from the dropdown
5. Click "Sign In"

**OR** use the Quick Login buttons for instant access!

## Notes

- All credentials are for **demo purposes only**
- No password is required (mock authentication)
- Data is stored in mock files under `src/data/`
- Session persists in browser localStorage
- Logout is available from the user menu in the navbar

## Testing Different Scenarios

### As a Student

1. Login as `rahul.sharma@student.edu`
2. View your team information (Team Alpha)
3. Check upcoming evaluation sessions
4. See mentor meeting schedules
5. Review submission status

### As a Faculty

1. Login as `amit.kumar@faculty.edu`
2. View allocated teams
3. Start an evaluation session
4. Navigate through sessions using tabs
5. Review pending submissions

### As an Admin

1. Login as `admin@edu.in`
2. View system-wide statistics
3. Check faculty allocation table
4. Review team management
5. Monitor evaluation schedules

Enjoy exploring the PBL Management System! 🚀
