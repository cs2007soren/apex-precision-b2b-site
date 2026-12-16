<?php
/**
 * ApexPrecision B2B Industrial Theme Functions
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function apex_theme_setup() {
    add_theme_support( 'title-tag' );
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
    register_nav_menus( array(
        'primary' => __( 'Primary B2B Navigation', 'apexprecision' ),
        'footer'  => __( 'Footer Navigation', 'apexprecision' ),
    ) );
}
add_action( 'after_setup_theme', 'apex_theme_setup' );

function apex_enqueue_assets() {
    wp_enqueue_style( 'apex-main-style', get_template_directory_uri() . '/assets/styles.css', array(), '1.1.0' );
    wp_enqueue_script( 'apex-data', get_template_directory_uri() . '/assets/data.js', array(), '1.1.0', true );
    wp_enqueue_script( 'apex-i18n', get_template_directory_uri() . '/assets/i18n.js', array( 'apex-data' ), '1.1.0', true );
    wp_enqueue_script( 'apex-main-js', get_template_directory_uri() . '/assets/main.js', array( 'apex-data', 'apex-i18n' ), '1.1.0', true );
}
add_action( 'wp_enqueue_scripts', 'apex_enqueue_assets' );

/**
 * Register Custom Post Type: Precision CNC Components
 */
function apex_register_cnc_products_cpt() {
    register_post_type( 'cnc_product', array(
        'labels' => array(
            'name'          => __( 'CNC Products', 'apexprecision' ),
            'singular_name' => __( 'CNC Product', 'apexprecision' ),
        ),
        'public'       => true,
        'has_archive'  => true,
        'menu_icon'    => 'dashicons-admin-tools',
        'supports'     => array( 'title', 'editor', 'thumbnail', 'custom-fields' ),
        'show_in_rest' => true,
    ) );
}
add_action( 'init', 'apex_register_cnc_products_cpt' );
