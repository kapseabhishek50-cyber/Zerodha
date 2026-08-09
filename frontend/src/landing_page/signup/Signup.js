import React from 'react';

function Signup() {
    return (
        <>
            <div class="row mt-3 mb-5"> 
                <div class="col-6 offset-3">
                    <h1 class="col-6 mb-5">Signup</h1>
                    <form action="http://localhost:3001/" novalidate class="needs-validation">
                        <div class="mb-3">
                            <label for="username" class="form-lable">Username</label>
                            <input name="username" id="username" type="text" class="form-control" required/>
                                <div class="valid-feedback">Looks good!</div>
                        </div>

                        <div class="mb-3">
                            <label for="email" class="form-lable">Email</label>
                            <input name="email" id="email" type="email" class="form-control" required/>

                        </div>

                        <div class="mb-3">
                            <label for="password" class="form-lable">Password</label>
                            <input name="password" id="password" type="password" class="form-control" required/>
                                <div class="valid-feedback">Looks good!</div>
                        </div>
                        <button class="btn btn-success">Signup</button>

                    </form>
                    
                </div>
            </div>
            <div class="row mt-3 mb-5"> 
                <div class="col-6 offset-3">
                    <h1 class="col-6 mb-5">Login</h1>
                    <form action="http://localhost:3001/" novalidate class="needs-validation">
                        <div class="mb-3">
                            <label for="username" class="form-lable">Username</label>
                            <input name="username" id="username" type="text" class="form-control" required/>
                                <div class="valid-feedback">Looks good!</div>
                        </div>
                        <div class="mb-3">
                            <label for="password" class="form-lable">Password</label>
                            <input name="password" id="password" type="password" class="form-control" required/>
                                <div class="valid-feedback">Looks good!</div>
                        </div>
                        <button class="btn btn-success">Login</button>

                    </form>
                    
                </div>
            </div>
        </>

    );
}

export default Signup;