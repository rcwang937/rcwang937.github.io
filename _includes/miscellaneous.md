## Robots

{% comment %}Keep the photo in assets/img/robotera-m7.png; _site is generated output.{% endcomment %}
{% assign robotera_photo = site.static_files | where: "path", "/assets/img/robotera-m7.png" | first %}
<div class="robotera-entry">
  <p>I have worked with the <a href="https://www.robotera.com/en/#/product/M7">Robotera M7 robot</a> on sorting parcels by shipping label.</p>
{% if robotera_photo %}
<figure class="robotera-photo">
  <img src="{{ robotera_photo.path | relative_url }}" alt="Robotera M7 robot" loading="lazy">
</figure>
{% endif %}
</div>
