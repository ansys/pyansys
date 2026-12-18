.. _ref_index:

.. title:: PyAnsys

.. jinja:: project_context

  .. raw:: html

    <!-- ===================== Carousel Section ===================== -->
    <div id="customCarousel" class="carousel slide" data-bs-ride="carousel">
      <div class="carousel-background">
        <div class="carousel-content">
          <h2>PyAnsys</h2>
          <p>
            PyAnsys provides Pythonic access to Ansys simulation tools, making automation,
            scripting, and integration easier for engineers and developers.
          </p>
          <a href="projects.html" class="btn btn-custom">Explore projects</a>
          <a href="blog.html" class="btn btn-custom">Latest news</a>
          <a href="mailto:pyansys.core@ansys.com" class="btn btn-custom">Contact us</a>
          <a href="https://developer.synopsys.com/" class="btn btn-custom" target="_blank" rel="noopener noreferrer">Developer portal</a>
        </div>
      </div>
    </div>

    <!-- Swiper CSS/JS for carousels -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>


    <!-- ===================== Workflows Call-to-Action ===================== -->
    <div class="workflow-cta">
      <div class="workflow-cta-left">
        <div class="workflow-cta-icon">
          <script src="https://unpkg.com/lucide@latest"></script>
          <i data-lucide="layers"></i>
          <script>
            lucide.createIcons();
          </script>
        </div>
        <div>
          <h3 class="workflow-cta-title">PyAnsys workflows</h3>
          <div class="workflow-content">
            Your gateway to advanced engineering automation. Discover how to seamlessly combine multiple PyAnsys libraries to build powerful, real-world simulation and data processing pipelines.
          </div>
        </div>
        <div class="workflow-cta-btn-container">
          <a href="https://workflows.docs.pyansys.com/" class="workflow-cta-btn btn btn-primary">
            Explore
          </a>
        </div>
      </div>
    </div>

    <!-- ===================== Libraries Section ===================== -->
    <section id="libraries">
      <h2>PyAnsys libraries
        <a href="projects.html" class="btn btn-link float-end">More libraries</a>
      </h2>
      <div class="swiper">
        <div class="swiper-wrapper">
          {% for project, metadata in projects['projects'].items() %}
            {% set families = metadata.get('families', ['Other']) %}
            {% set family_display = families[0] | lower | replace(' ', '-') %}
            {% set tags = metadata.get('tags', []) %}
            <div class="swiper-slide">
              <div
                class="project-card sd-card sd-shadow-sm sd-card-hover"
                data-families="{{ families }}"
                data-family="{{ family_display }}"
                data-tags="{{ tags }}"
                onclick="window.location.href='{{ metadata['documentation']['base'] }}';"
              >
                <img class="project-thumbnail" src="{{ metadata['thumbnail'] }}" />
                <div class="sd-card-body">
                  <p class="sd-card-title sd-font-weight-bold">{{ metadata['name'] }}</p>
                  <p class="sd-card-body-text">{{ metadata['description'] }}</p>
                  <p class="sd-card-text">
                    {% for family in families %}
                      <span class="sd-sphinx-override sd-badge sd-bg-muted sd-text-primary">{{ family }}</span>
                    {% endfor %}
                    {% for tag in metadata['tags'] %}
                      <span class="sd-sphinx-override sd-badge sd-bg-muted sd-text-primary">{{ tag }}</span>
                    {% endfor %}
                  </p>
                </div>
              </div>
            </div>
          {% endfor %}
        </div>
        <!-- Pagination dots -->
        <div class="swiper-pagination"></div>
      </div>

      <script src="_static/landing-page/js/project_cards.js"></script>
    </section>

    <!-- ===================== MCP Call-to-Action ===================== -->
    <div class="workflow-cta">
      <div class="workflow-cta-left">
        <div class="workflow-cta-icon">
          <script src="https://unpkg.com/lucide@latest"></script>
          <i data-lucide="sparkles"></i>
          <script>
            lucide.createIcons();
          </script>
        </div>
        <div>
          <h3 class="workflow-cta-title">PyAnsys MCPs</h3>
          <div class="workflow-content">
            Connect AI assistants like Synopsys Autopilot, Claude and GPT directly to Ansys products. The PyAnsys MCP Hub provides a collection of Model Context Protocol servers for PyAnsys libraries.
          </div>
        </div>
        <div class="workflow-cta-btn-container">
          <a href="https://mcp.docs.pyansys.com/" class="workflow-cta-btn btn btn-primary">
            Explore
          </a>
        </div>
      </div>
    </div>

    <!-- ===================== Blogs Section ===================== -->
    <section id="blogs">
      <h2>Recent blogs

        <a href="blog.html" class="btn btn-link float-end">More blogs</a>
      </h2>
      <div class="blogs-landingpage" id="blogs-landingpage"></div>
    </section>


    <!-- ===================== Support Section ===================== -->
    <section id="support" class="my-5">
      <h2 class="mb-4">How we support our users all over the world</h2>
      <div class="row">
        <div class="col-md-6">
          <div class="step">
            <div class="icon">
              <i class="fas fa-power-off"></i>
            </div>
            <div class="text">
              <h4>Pre simulation</h4>
              <p>Define your simulation setup by specifying the geometry in a flexible, parametric format.</p>
            </div>
          </div>
          <div class="step">
            <div class="icon">
              <i class="fas fa-rocket"></i>
            </div>
            <div class="text">
              <h4>During simulation</h4>
              <p>Run high-fidelity simulations and gather comprehensive results that reflect the dynamics of your system.</p>
            </div>
          </div>
          <div class="step">
            <div class="icon">
              <i class="fas fa-chart-bar"></i>
            </div>
            <div class="text">
              <h4>Post simulation</h4>
              <p>Extract, visualize, and interpret key data from your simulation to drive the next phase of your project.</p>
            </div>
          </div>
        </div>
        <!-- Right column: testimonials carousel using Swiper -->
        <div class="col-md-6">
          <div class="swiper" id="testimonials-swiper">
            <div class="swiper-wrapper" id="testimonials-wrapper">
              <!-- Testimonials will be injected here by testimonials.js -->
            </div>
            <!-- Pagination dots -->
            <div class="swiper-pagination"></div>
          </div>
        </div>
      </div>
    </section>

.. toctree::
   :maxdepth: 2
   :hidden:

   getting-started
   projects
   other-contribs
   blog
