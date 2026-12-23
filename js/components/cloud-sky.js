// The looping cloud video, used behind the title on every page.
customElements.define("cloud-sky", class extends HTMLElement {
  connectedCallback() {
    this.ariaHidden = "true";
    this.innerHTML = `
      <video autoplay muted loop playsinline preload="auto" poster="assets/images/clouds-poster.jpg">
        <source src="assets/video/clouds-loop-720.mp4" type="video/mp4" media="(max-width: 800px)">
        <source src="assets/video/clouds-loop.mp4" type="video/mp4">
      </video>`;
    const video = this.firstElementChild;
    video.muted = true; // browsers only autoplay muted video
    video.play().catch(() => {}); // if blocked, the poster picture stays
  }
});
