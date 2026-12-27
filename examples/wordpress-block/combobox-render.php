<?php
/**
 * Example WordPress block render.php using shadcn-web (`@ui-sdk/web/combobox`).
 *
 * Replaces hand-rolled `combobox.js` (~4 KB) with native Light DOM progressive
 * enhancement while preserving 0 KB JS on pages without this block.
 */

defined( 'ABSPATH' ) || exit;

$label       = sanitize_text_field( (string) ( $attributes['label'] ?? '' ) );
$placeholder = sanitize_text_field( (string) ( $attributes['placeholder'] ?? __( 'Search...', 'shadcn-blocks' ) ) );
$options     = is_array( $attributes['items'] ?? null ) ? $attributes['items'] : array();
$uid         = wp_unique_id( 'sc-combobox-' );

// Enqueue `@ui-sdk/web/combobox` ESM module & standalone CSS only when this block renders.
wp_enqueue_script_module( 'shadcn-web-combobox' );
wp_enqueue_style( 'shadcn-web-components' );

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class' => 'sc-combobox-wrap',
	)
);
?>
<div <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( '' !== $label ) : ?>
		<label for="<?php echo esc_attr( $uid ); ?>"><?php echo esc_html( $label ); ?></label>
	<?php endif; ?>

	<ui-combobox>
		<ui-combobox-input>
			<input
				id="<?php echo esc_attr( $uid ); ?>"
				type="text"
				class="sc-combobox-input"
				placeholder="<?php echo esc_attr( $placeholder ); ?>"
				autocomplete="off"
			/>
		</ui-combobox-input>

		<ui-combobox-content hidden class="sc-combobox-content">
			<?php foreach ( $options as $opt ) : ?>
				<?php
				$opt_label = sanitize_text_field( (string) ( $opt['label'] ?? '' ) );
				$opt_value = sanitize_text_field( (string) ( $opt['value'] ?? sanitize_title( $opt_label ) ) );
				if ( '' === $opt_label ) {
					continue;
				}
				?>
				<ui-combobox-item value="<?php echo esc_attr( $opt_value ); ?>" class="sc-combobox-item">
					<?php echo esc_html( $opt_label ); ?>
				</ui-combobox-item>
			<?php endforeach; ?>
		</ui-combobox-content>
	</ui-combobox>
</div>
