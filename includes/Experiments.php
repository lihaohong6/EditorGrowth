<?php

namespace MediaWiki\Extension\EditorGrowth;

use MediaWiki\Config\Config;

class Experiments {

	private const EDIT_CLICK = '#ca-edit a, #ca-ve-edit a, #ca-edit-sticky-header, #ca-ve-edit-sticky-header, '
		. '#ca-more-edit a, #ca-more-ve-edit a';

	private const CREATE_ACCOUNT_CLICK = '#pt-createaccount a';

	public const array EXPERIMENTS = [
		'single-edit-tab-v1' => [
			'buckets' => [
				'control' => 1,
				'source-only' => 1,
				'visual-only' => 1
			],
			'styles' => 'ext.editorGrowth.singleEditTab',
			'script' => 'experiments/single_edit_tab.js',
			'actions' => [
				'edit_click' => self::EDIT_CLICK,
			],
		],
		'edit-button-prominence-v1' => [
			'buckets' => [
				'control' => 1,
				'prominent' => 1
			],
			'styles' => 'ext.editorGrowth.editButtonProminence',
			'script' => 'experiments/edit_button_prominence/scripts.js',
			'messages' => [
				'editorgrowth-editthispage',
			],
			'actions' => [
				'edit_click' => self::EDIT_CLICK,
			],
		],
		'temp-conversion-v1' => [
			'buckets' => [
				'control' => 1,
				'variant' => 1
			],
			'styles' => 'ext.editorGrowth.tempConversion',
			'script' => 'experiments/temp_conversion/scripts.js',
			'messages' => [
				'editorgrowth-convert-account-cta',
			],
			'actions' => [
				'create_account_click' => self::CREATE_ACCOUNT_CLICK,
			],
		],
		'edit-count-contribs-v1' => [
			'buckets' => [
				'control' => 1,
				'variant' => 1
			],
			'script' => 'experiments/edit_count_contribs.js',
			'messages' => [
				'editorgrowth-user-edits',
				'editorgrowth-user-edits-link',
				'tooltip-pt-createaccount',
			],
			'actions' => [
				'edit_click' => self::EDIT_CLICK,
			],
		],
	];

	/** @return array<string,array> */
	public static function getEnabled( Config $config ): array {
		$enabled = [];
		foreach ( $config->get( 'EditorGrowthEnabledExperiments' ) as $name => $options ) {
			if ( isset( self::EXPERIMENTS[$name] ) ) {
				$spec = self::EXPERIMENTS[$name];
				$spec['options'] = $options + ( $spec['options'] ?? [] );
				$enabled[$name] = $spec;
			}
		}
		return $enabled;
	}
}
