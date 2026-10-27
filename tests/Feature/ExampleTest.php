<?php

test('returns a successful response', function () {
    $response = $this->get(route('registration'));

    $response->assertOk();
});

