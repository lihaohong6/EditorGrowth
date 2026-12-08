( function () {
	if (
		!document.documentElement.classList.contains( 'ext-editorgrowth-temp-conversion-v1-variant' )
	) {
		return;
	}
	document.addEventListener( 'DOMContentLoaded', () => {
		if ( !RLCONF.wgUserIsTemp ) {
			return;
		}
		const messages = mwEditorGrowth.experiments[ 'temp-conversion-v1' ].messages;

		document.body.classList.add( 'ext-editorgrowth-is-temp' );

		// replace create account with cta
		const createAccountContainer = document.querySelector( '#pt-createaccount' );
		if ( createAccountContainer ) {
			createAccountContainer.querySelector( 'a span' ).textContent = messages[ 'editorgrowth-convert-account-cta' ];

			// move to before username
			const usernameContainer = document.querySelector( '#pt-userpage' );
			if ( usernameContainer ) {
				usernameContainer.insertAdjacentElement( 'beforebegin', createAccountContainer );
			}
		}
	} );
}() );
