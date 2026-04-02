namespace Valid
{
    /// <summary>
    /// Singleton validation class useful to validate a password.
    /// </summary>
    public class IPasswordValidator
    {
        private static IPasswordValidator Istanza;

        /// <summary>
        /// Returns the unique creatable instace of the current class.
        /// </summary>
        public static IPasswordValidator IstanzaUnica
        {
            get
            {
                if (Istanza is null)
                {
                    Istanza = new IPasswordValidator();
                }
                return Istanza;
            }

        }


        /// <summary>
        /// Validates the specified password against the following rules:
        ///  1 - must have at least eight characters
        ///  2 - must contain at least one lower letter
        ///  3 - must contain at least one uppercase letter
        ///  4 - must contain at least one number
        /// </summary>
        /// <param name="stringValue">The password to validate.</param>
        /// <returns>true if the specified password satisfy all rules; otherwise, false.</returns>
        public bool ValidateThePassword(string stringValue)
        {
            //verifico non abbia una lunghezza inferiore ad 8
            if (stringValue.Length > 8)
            {
                //verifico contenga un carattere maiuscolo
                bool booleanContainsChar = false;
                foreach (var carattere in stringValue)
                {
                    if (char.IsUpper(carattere))
                    {
                        booleanContainsChar = true;
                    }
                    else
                    {
                        booleanContainsChar = false;
                    }
                }
                if (booleanContainsChar)
                {
                    //verifico contenga un carattere minuscolo
                    foreach (var carattere in stringValue)
                    {
                        if (char.IsLower(carattere))
                        {
                            booleanContainsChar = true;
                        }
                        else
                        {
                            booleanContainsChar = false;
                        }
                    }
                    if (booleanContainsChar)
                    {
                        //verifico contenga un numero
                        foreach (var carattere in stringValue)
                        {
                            if (char.IsLower(carattere))
                            {
                                booleanContainsChar = true;
                            }
                            else
                            {
                                booleanContainsChar = false;
                            }
                        }
                        if (booleanContainsChar)
                        {
                            return booleanContainsChar;
                        }
                        else
                        {
                            return booleanContainsChar;
                        }
                    }
                    else
                    {
                        return false;
                    }
                }
                else
                {
                    return false;
                }
            }
            else
            {
                return false;
            }
        }
    }
}
