// Soft authentication: trust the logged-in frontend.
// If there is no session user (e.g. session expired or server restarted),
// reconstruct the identity from request headers sent by the frontend.
// This middleware never blocks a request.
const attachUser = (req, res, next) => {
  if (!(req.session && req.session.user && req.session.user.id)) {
    const id = req.headers['x-user-id']
    if (id && req.session) {
      req.session.user = {
        id,
        username: req.headers['x-username'] || '',
        role: req.headers['x-user-role'] || 'teacher',
        courseId: req.headers['x-course-id'] || undefined
      }
    }
  }
  next()
}

// Kept for backwards-compatible route definitions; both are now non-blocking.
const requireAuth = attachUser
const requireRole = () => attachUser

module.exports = { requireAuth, requireRole, attachUser }
