% Types de crime
crime_type(assassinat).
crime_type(vol).
crime_type(escroquerie).

% Suspects
suspect(john).
suspect(mary).
suspect(alice).
suspect(bruno).
suspect(sophie).

% Témoignages
eyewitness_identification(mary, assassinat).
eyewitness_identification(john, vol).
eyewitness_identification(alice, escroquerie).

% Motifs
has_motive(john, vol).
has_motive(mary, assassinat).
has_motive(alice, escroquerie).

% Preuves matérielles
has_fingerprint_on_weapon(john, vol).
has_fingerprint_on_weapon(mary, assassinat).

was_near_crime_scene(john, vol).
was_near_crime_scene(mary, assassinat).

has_bank_transaction(alice, escroquerie).
has_bank_transaction(bruno, escroquerie).

owns_fake_identity(sophie, escroquerie).

% Règles de culpabilité
is_guilty(Suspect, vol) :-
    has_motive(Suspect, vol),
    was_near_crime_scene(Suspect, vol),
    ( has_fingerprint_on_weapon(Suspect, vol)
    ; eyewitness_identification(Suspect, vol)
    ).

is_guilty(Suspect, assassinat) :-
    has_motive(Suspect, assassinat),
    was_near_crime_scene(Suspect, assassinat),
    ( has_fingerprint_on_weapon(Suspect, assassinat)
    ; eyewitness_identification(Suspect, assassinat)
    ).

is_guilty(Suspect, escroquerie) :-
    has_motive(Suspect, escroquerie),
    has_bank_transaction(Suspect, escroquerie),
    ( owns_fake_identity(Suspect, escroquerie)
    ; eyewitness_identification(Suspect, escroquerie)
    ).

% Point d'entrée principal
crime(Suspect, CrimeType) :-
    ( is_guilty(Suspect, CrimeType) ->
        writeln(guilty)
    ; writeln(not_guilty)
    ).
