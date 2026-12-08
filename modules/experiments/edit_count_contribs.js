( function () {
	if (
		!document.documentElement.classList.contains( 'ext-editorgrowth-edit-count-contribs-v1-variant' )
	) {
		return;
	}
	document.addEventListener( 'DOMContentLoaded', () => {
		console.log( mw );
		const messages = mwEditorGrowth.experiments[ 'edit-count-contribs-v1' ].messages;

		let contribsContainer = document.querySelector( '#pt-mycontris' );
		if ( !contribsContainer ) {
			contribsContainer = document.createElement( 'li' );
			contribsContainer.id = 'pt-mycontris';
			contribsContainer.className = 'mw-list-item';
			contribsContainer.appendChild( document.createElement( 'a' ) );
			contribsContainer.querySelector( 'a' ).href = RLCONF.wgArticlePath.replace( '$1', messages[ 'editorgrowth-user-edits-link' ] );
			contribsContainer.querySelector( 'a' ).appendChild( document.createElement( 'span' ) );
		}

		const editCount = RLCONF.wgUserEditCount || 0;
		contribsContainer.querySelector( 'a span' ).textContent = messages[ 'editorgrowth-user-edits' ].replace( '$1', editCount );
		contribsContainer.querySelector( 'a' ).title = messages[ 'tooltip-pt-createaccount' ];

		// move to behind username
		const userPageContainer = document.querySelector( '#pt-userpage' );
		if ( userPageContainer ) {
			userPageContainer.insertAdjacentElement( 'afterend', contribsContainer );
		} else {
			const personalToolsContainer = document.querySelector( '#p-personal ul' );
			if ( personalToolsContainer ) {
				personalToolsContainer.insertAdjacentElement( 'afterbegin', contribsContainer );
			}
		}
	} );
}() );
