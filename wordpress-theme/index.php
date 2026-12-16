<?php
/**
 * Main WordPress Template Entry
 */
get_header();
?>
<main class="section">
  <div class="container">
    <?php
    if ( have_posts() ) :
        while ( have_posts() ) :
            the_post();
            echo '<article class="panel" style="margin-bottom:24px;">';
            echo '<h1>' . esc_html( get_the_title() ) . '</h1>';
            the_content();
            echo '</article>';
        endwhile;
    else :
        echo '<p>No content found.</p>';
    endif;
    ?>
  </div>
</main>
<?php
get_footer();
