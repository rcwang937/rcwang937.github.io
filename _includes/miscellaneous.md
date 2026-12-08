## Robots

Alongside my research, I have worked with the [Robotera M7 robot](https://www.robotera.com/en/#/product/M7).

{% comment %}Add assets/img/robotera-m7.jpg to display the photo below.{% endcomment %}
{% assign robotera_photo = site.static_files | where: "path", "/assets/img/robotera-m7.png" | first %}
{% if robotera_photo %}
<figure class="robotera-photo">
  <img src="{{ robotera_photo.path | relative_url }}" alt="Robotera M7 robot" loading="lazy">
</figure>
{% endif %}
