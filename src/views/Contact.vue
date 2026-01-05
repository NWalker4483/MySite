<template>
  <section>
    <h2 class="section-title">GET IN TOUCH</h2>
    <div class="grid grid-2">
      <div class="contact-info">
        <div class="glass-panel">
          <h3>Let's Connect</h3>
          <p>
            I'm always interested in hearing about new projects and
            opportunities. Whether you have a question or just want to say hi,
            feel free to reach out!
          </p>
          <div class="contact-details">
            <p>
              <strong>Email:</strong>
              <a href="mailto:nilezwalker@gmail.com">nilezwalker@gmail.com</a>
            </p>
            <p><strong>Location:</strong> Columbia, MD</p>
          </div>
        </div>
      </div>
      <div class="contact-form">
        <form class="glass-panel">
          <div class="form-group">
            <label for="name">Name</label>
            <input type="text" id="name" name="name" required />
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" name="email" required />
          </div>
          <div class="form-group">
            <label for="subject">Subject</label>
            <input type="text" id="subject" name="subject" required />
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="5" required></textarea>
          </div>
          <button type="submit" class="btn btn-full">Send Message</button>
        </form>
      </div>
    </div>
  </section>
</template>

<style>
/* Component-specific styles */
.contact-details {
  margin-top: 2rem;
}

.contact-details p {
  margin: 1rem 0;
}

@media (max-width: 768px) {
  .contact-form {
    margin-top: 2rem;
  }
}
</style>
