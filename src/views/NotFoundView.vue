<template>
  <div class="not-found">
    <div class="container">
      <div class="not-found-content">
        <h1 class="not-found-code">404<span class="sr-only"> Page Not Found</span></h1>
        <h2 class="not-found-title">Page Not Found</h2>
        <p class="not-found-description">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <router-link to="/" class="btn btn-primary"> ← Go Back Home </router-link>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.not-found {
  min-height: calc(100vh - 70px);
  padding-top: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.not-found-content {
  max-width: 500px;
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
  padding: 40px 32px;
}

.not-found-code {
  font-family: var(--font-display);
  font-size: 8rem;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 16px;
  line-height: 1;
}

.not-found-title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.not-found-description {
  font-size: 1rem;
  color: var(--text-secondary);
  margin-bottom: 32px;
}

@media (max-width: 767px) {
  .not-found-code {
    font-size: 5rem;
  }

  .not-found-title {
    font-size: 1.25rem;
  }

  .not-found-description {
    font-size: 0.9rem;
  }
}

@media (max-width: 479px) {
  .not-found-code {
    font-size: 4rem;
  }

  .not-found-title {
    font-size: 1.1rem;
  }

  .not-found-description {
    font-size: 0.85rem;
    margin-bottom: 24px;
  }

  .not-found-content {
    padding: 24px 16px;
  }
}

@media (max-width: 319px) {
  .not-found-code {
    font-size: 3.5rem;
  }

  .not-found-title {
    font-size: 1rem;
  }
}
</style>
